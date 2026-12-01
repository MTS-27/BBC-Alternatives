'use strict';

(function () {
  const CATEGORY_ORDER = [
    'All',
    'Weather',
    'News',
    'Audio',
    'Education',
    'Food',
    'Video',
    'Sport',
    'UK Nations',
    'Children'
  ];

  const entries = Array.isArray(window.BBC_ALTERNATIVES)
    ? window.BBC_ALTERNATIVES
    : [];

  const searchInput = document.getElementById('search-input');
  const tagSelect = document.getElementById('tag-select');
  const sortSelect = document.getElementById('sort-select');
  const categoryContainer = document.getElementById('category-buttons');
  const directoryList = document.getElementById('directory-list');
  const resultStatus = document.getElementById('result-status');
  const resetBtn = document.getElementById('reset-btn');
  const exportOpmlBtn = document.getElementById('export-opml-btn');
  const emptyState = document.getElementById('empty-state');
  const emptyResetBtn = document.getElementById('empty-reset-btn');
  const dataErrorState = document.getElementById('data-error-state');
  const reloadBtn = document.getElementById('reload-btn');

  if (
    !searchInput ||
    !tagSelect ||
    !sortSelect ||
    !categoryContainer ||
    !directoryList ||
    !resultStatus ||
    !resetBtn ||
    !exportOpmlBtn ||
    !emptyState ||
    !emptyResetBtn ||
    !dataErrorState ||
    !reloadBtn
  ) {
    return;
  }

  const state = {
    query: '',
    category: 'All',
    tag: 'all',
    sort: 'default'
  };

  function buildCategoryCounts(list) {
    const counts = { All: list.length };
    list.forEach(function (item) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }

  function getOrderedCategories(counts) {
    const known = CATEGORY_ORDER.filter(function (cat) {
      return cat === 'All' || (counts[cat] && counts[cat] > 0);
    });
    const extra = Object.keys(counts)
      .filter(function (cat) {
        return known.indexOf(cat) === -1;
      })
      .sort();
    return known.concat(extra);
  }

  function collectUniqueTags(list) {
    const tagMap = Object.create(null);
    list.forEach(function (item) {
      item.alternatives.forEach(function (alt) {
        alt.tags.forEach(function (tag) {
          const key = tag.toLowerCase();
          if (!tagMap[key]) {
            tagMap[key] = tag;
          }
        });
      });
    });
    return Object.keys(tagMap)
      .sort()
      .map(function (key) {
        return tagMap[key];
      });
  }

  function populateTagSelect(tags) {
    tags.forEach(function (tag) {
      const option = document.createElement('option');
      option.value = tag.toLowerCase();
      option.textContent = tag;
      tagSelect.appendChild(option);
    });
  }

  function renderCategoryButtons(categories, counts) {
    categoryContainer.textContent = '';
    categories.forEach(function (cat) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-btn';
      btn.dataset.category = cat;
      btn.setAttribute('aria-pressed', state.category === cat ? 'true' : 'false');
      btn.textContent = cat + ' (' + (counts[cat] || 0) + ')';
      btn.addEventListener('click', function () {
        state.category = cat;
        updateCategoryButtonStates();
        applyFiltersAndRender();
      });
      categoryContainer.appendChild(btn);
    });
  }

  function updateCategoryButtonStates() {
    const buttons = categoryContainer.querySelectorAll('.cat-btn');
    buttons.forEach(function (btn) {
      const active = btn.dataset.category === state.category;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function matchesQuery(item, q) {
    if (!q) {
      return true;
    }
    const haystackParts = [
      item.bbcService,
      item.bbcNote,
      item.category,
      item.whyBetter
    ];
    item.alternatives.forEach(function (alt) {
      haystackParts.push(alt.name, alt.domain, alt.summary);
      if (alt.rss) {
        haystackParts.push('rss', alt.rss);
      }
      alt.tags.forEach(function (t) {
        haystackParts.push(t);
      });
    });
    const haystack = haystackParts.join(' ').toLowerCase();
    return haystack.indexOf(q) !== -1;
  }

  function matchesTag(item, selectedTag) {
    if (selectedTag === 'all') {
      return true;
    }
    return item.alternatives.some(function (alt) {
      return alt.tags.some(function (tag) {
        return tag.toLowerCase() === selectedTag;
      });
    });
  }

  function sortEntries(list, sortMode) {
    if (sortMode === 'az') {
      return list.slice().sort(function (a, b) {
        return a.bbcService.localeCompare(b.bbcService);
      });
    }
    if (sortMode === 'category') {
      return list.slice().sort(function (a, b) {
        const catCompare = a.category.localeCompare(b.category);
        return catCompare !== 0
          ? catCompare
          : a.bbcService.localeCompare(b.bbcService);
      });
    }
    return list;
  }

  function createEntryElement(item) {
    const article = document.createElement('article');
    article.className = 'entry';
    article.id = item.id;

    const header = document.createElement('div');
    header.className = 'entry-header';

    const titleWrap = document.createElement('div');
    titleWrap.className = 'entry-title-wrap';

    const title = document.createElement('h2');
    title.className = 'entry-title';
    title.textContent = item.bbcService;

    const permalink = document.createElement('a');
    permalink.className = 'entry-permalink';
    permalink.href = '#' + item.id;
    permalink.setAttribute('aria-label', 'Direct link to ' + item.bbcService);
    permalink.textContent = '#';

    titleWrap.appendChild(title);
    titleWrap.appendChild(permalink);

    const catStamp = document.createElement('span');
    catStamp.className = 'entry-category';
    catStamp.textContent = '[' + item.category + ']';

    header.appendChild(titleWrap);
    header.appendChild(catStamp);
    article.appendChild(header);

    const bbcNote = document.createElement('p');
    bbcNote.className = 'bbc-note';
    bbcNote.textContent = item.bbcNote;
    article.appendChild(bbcNote);

    const whyBox = document.createElement('div');
    whyBox.className = 'why-better';

    const whyLabel = document.createElement('span');
    whyLabel.className = 'why-label';
    whyLabel.textContent = 'Why switch';

    const whyText = document.createElement('span');
    whyText.textContent = item.whyBetter;

    whyBox.appendChild(whyLabel);
    whyBox.appendChild(whyText);
    article.appendChild(whyBox);

    const altList = document.createElement('ul');
    altList.className = 'alt-list';

    item.alternatives.forEach(function (alt) {
      const li = document.createElement('li');
      li.className = 'alt-item';

      const topRow = document.createElement('div');
      topRow.className = 'alt-top';

      const link = document.createElement('a');
      link.className = 'alt-link';
      link.href = alt.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = alt.name;

      const domain = document.createElement('span');
      domain.className = 'alt-domain';
      domain.textContent = '(' + alt.domain + ')';

      topRow.appendChild(link);
      topRow.appendChild(domain);

      if (alt.rss) {
        const rssLink = document.createElement('a');
        rssLink.className = 'rss-link';
        rssLink.href = alt.rss;
        rssLink.target = '_blank';
        rssLink.rel = 'noopener noreferrer';
        rssLink.textContent = 'RSS feed';
        rssLink.setAttribute('aria-label', alt.name + ' RSS feed');
        topRow.appendChild(rssLink);
      }

      li.appendChild(topRow);

      const summary = document.createElement('p');
      summary.className = 'alt-summary';
      summary.textContent = alt.summary;
      li.appendChild(summary);

      const tagList = document.createElement('ul');
      tagList.className = 'tag-list';
      tagList.setAttribute('aria-label', 'Access and status tags');

      alt.tags.forEach(function (tagText) {
        const tagLi = document.createElement('li');
        tagLi.className = 'tag-stamp';
        tagLi.textContent = '[' + tagText + ']';
        tagList.appendChild(tagLi);
      });

      li.appendChild(tagList);
      altList.appendChild(li);
    });

    article.appendChild(altList);
    return article;
  }

  function syncUrlState() {
    if (!window.history || typeof window.history.replaceState !== 'function') {
      return;
    }
    const params = new URLSearchParams();
    if (state.query) {
      params.set('q', state.query);
    }
    if (state.category !== 'All') {
      params.set('cat', state.category);
    }
    if (state.tag !== 'all') {
      params.set('tag', state.tag);
    }
    if (state.sort !== 'default') {
      params.set('sort', state.sort);
    }
    const queryString = params.toString();
    const nextUrl =
      window.location.pathname +
      (queryString ? '?' + queryString : '') +
      window.location.hash;
    window.history.replaceState(null, '', nextUrl);
  }

  function restoreStateFromUrl(validCategories, validTags) {
    const params = new URLSearchParams(window.location.search);
    const q = (params.get('q') || '').trim();
    const cat = params.get('cat') || 'All';
    const tag = (params.get('tag') || 'all').toLowerCase();
    const sort = params.get('sort') || 'default';

    state.query = q;
    state.category = validCategories.indexOf(cat) !== -1 ? cat : 'All';
    state.tag = validTags.indexOf(tag) !== -1 ? tag : 'all';
    state.sort =
      sort === 'az' || sort === 'category' || sort === 'default'
        ? sort
        : 'default';

    searchInput.value = state.query;
    tagSelect.value = state.tag;
    sortSelect.value = state.sort;
  }

  function hasActiveFilters() {
    return (
      state.query !== '' ||
      state.category !== 'All' ||
      state.tag !== 'all' ||
      state.sort !== 'default'
    );
  }

  function resetAllFilters() {
    state.query = '';
    state.category = 'All';
    state.tag = 'all';
    state.sort = 'default';

    searchInput.value = '';
    tagSelect.value = 'all';
    sortSelect.value = 'default';
    updateCategoryButtonStates();
    applyFiltersAndRender();
  }

  function applyFiltersAndRender() {
    const normalizedQuery = state.query.toLowerCase();

    const filtered = entries.filter(function (item) {
      const catOk =
        state.category === 'All' || item.category === state.category;
      return (
        catOk &&
        matchesTag(item, state.tag) &&
        matchesQuery(item, normalizedQuery)
      );
    });

    const sorted = sortEntries(filtered, state.sort);

    directoryList.textContent = '';
    if (sorted.length > 0) {
      const fragment = document.createDocumentFragment();
      sorted.forEach(function (item) {
        fragment.appendChild(createEntryElement(item));
      });
      directoryList.appendChild(fragment);
      directoryList.hidden = false;
      emptyState.hidden = true;
    } else {
      directoryList.hidden = true;
      emptyState.hidden = false;
    }

    const serviceWord = entries.length === 1 ? 'BBC service' : 'BBC services';
    const categoryNote =
      state.category !== 'All' ? ' in ' + state.category : '';
    resultStatus.textContent =
      'Showing ' +
      sorted.length +
      ' of ' +
      entries.length +
      ' ' +
      serviceWord +
      categoryNote;

    resetBtn.hidden = !hasActiveFilters();
    syncUrlState();
  }

  function isEditableElement(el) {
    if (!el) {
      return false;
    }
    const tag = el.tagName;
    return (
      tag === 'INPUT' ||
      tag === 'TEXTAREA' ||
      tag === 'SELECT' ||
      el.isContentEditable
    );
  }

  function escapeXml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function collectRssFeeds(list) {
    const feeds = [];
    list.forEach(function (item) {
      item.alternatives.forEach(function (alt) {
        if (alt.rss) {
          feeds.push({
            category: item.category,
            title: alt.name,
            htmlUrl: alt.url,
            xmlUrl: alt.rss
          });
        }
      });
    });
    return feeds;
  }

  function exportOpml(feeds) {
    const lines = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<opml version="2.0">',
      '  <head>',
      '    <title>Independent Alternatives to BBC Services — RSS Feeds</title>',
      '  </head>',
      '  <body>'
    ];
    feeds.forEach(function (feed) {
      lines.push(
        '    <outline type="rss" text="' +
          escapeXml(feed.title) +
          '" title="' +
          escapeXml(feed.title) +
          '" category="' +
          escapeXml(feed.category) +
          '" xmlUrl="' +
          escapeXml(feed.xmlUrl) +
          '" htmlUrl="' +
          escapeXml(feed.htmlUrl) +
          '"/>'
      );
    });
    lines.push('  </body>', '</opml>');

    const blob = new Blob([lines.join('\n')], {
      type: 'text/x-opml+xml;charset=utf-8'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bbc-alternatives-feeds.opml';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  function init() {
    reloadBtn.addEventListener('click', function () {
      window.location.reload();
    });

    if (entries.length === 0) {
      directoryList.hidden = true;
      emptyState.hidden = true;
      dataErrorState.hidden = false;
      resultStatus.textContent = 'Directory data unavailable.';
      return;
    }

    const rssFeeds = collectRssFeeds(entries);
    if (rssFeeds.length > 0) {
      exportOpmlBtn.textContent =
        'Export RSS (' + rssFeeds.length + ' feeds .opml)';
      exportOpmlBtn.hidden = false;
      exportOpmlBtn.addEventListener('click', function () {
        exportOpml(rssFeeds);
      });
    }

    const counts = buildCategoryCounts(entries);
    const categories = getOrderedCategories(counts);
    const uniqueTags = collectUniqueTags(entries);
    const lowerTags = uniqueTags.map(function (t) {
      return t.toLowerCase();
    });

    populateTagSelect(uniqueTags);
    restoreStateFromUrl(categories, lowerTags);
    renderCategoryButtons(categories, counts);

    searchInput.addEventListener('input', function () {
      state.query = searchInput.value.trim();
      applyFiltersAndRender();
    });

    tagSelect.addEventListener('change', function () {
      state.tag = tagSelect.value;
      applyFiltersAndRender();
    });

    sortSelect.addEventListener('change', function () {
      state.sort = sortSelect.value;
      applyFiltersAndRender();
    });

    resetBtn.addEventListener('click', resetAllFilters);
    emptyResetBtn.addEventListener('click', resetAllFilters);

    document.addEventListener('keydown', function (event) {
      if (
        event.key === '/' &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey &&
        !isEditableElement(document.activeElement)
      ) {
        event.preventDefault();
        searchInput.focus();
        searchInput.select();
      } else if (
        event.key === 'Escape' &&
        document.activeElement === searchInput
      ) {
        if (searchInput.value !== '') {
          state.query = '';
          searchInput.value = '';
          applyFiltersAndRender();
        } else {
          searchInput.blur();
        }
      }
    });

    applyFiltersAndRender();
  }

  init();
})();
