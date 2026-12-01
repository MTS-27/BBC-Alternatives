'use strict';

window.BBC_ALTERNATIVES = [
  {
    id: 'bbc-weather',
    bbcService: 'BBC Weather',
    bbcNote: 'UK and global weather forecasts, radar maps, and severe weather summaries.',
    category: 'Weather',
    whyBetter:
      'Since 2018 BBC Weather has sourced forecasts from DTN rather than the UK Met Office. Going straight to national meteorological agencies and open forecast viewers gives you raw model transparency, primary severe weather warnings, and zero ad-tech bloat.',
    alternatives: [
      {
        name: 'Met Office',
        url: 'https://www.metoffice.gov.uk/',
        domain: 'metoffice.gov.uk',
        summary: 'The official UK national meteorological service and primary issuer of UK National Severe Weather Warnings.',
        tags: ['Free', 'Public Service', 'UK Forecasts']
      },
      {
        name: 'Yr.no',
        url: 'https://www.yr.no/',
        domain: 'yr.no',
        summary: 'Joint service from the Norwegian Meteorological Institute and NRK offering high-resolution global forecasts and open weather APIs.',
        tags: ['Free', 'Public Service', 'Ad-Free']
      },
      {
        name: 'Windy',
        url: 'https://www.windy.com/',
        domain: 'windy.com',
        summary: 'Interactive forecast viewer letting you compare ECMWF, GFS, and ICON weather models side by side without registering.',
        tags: ['Free', 'Multi-Model', 'No Login']
      }
    ]
  },
  {
    id: 'bbc-news',
    bbcService: 'BBC News',
    bbcNote: 'UK and international breaking news, politics, business, and live reporting.',
    category: 'News',
    whyBetter:
      'Not-for-profit wire agencies, trust-owned dailies, and academic journalism publish primary-source reporting and deep analysis completely free without paywalls or subscription traps.',
    alternatives: [
      {
        name: 'Associated Press',
        url: 'https://apnews.com/',
        domain: 'apnews.com',
        summary: 'Independent, not-for-profit global news cooperative delivering straightforward fact-first dispatches without a paywall.',
        tags: ['Free', 'Non-Profit', 'Wire Service']
      },
      {
        name: 'The Guardian',
        url: 'https://www.theguardian.com/',
        domain: 'theguardian.com',
        rss: 'https://www.theguardian.com/uk/rss',
        summary: 'Trust-owned UK and international daily offering full access to reporting, live blogs, and investigations with no paywall.',
        tags: ['Free', 'Trust-Owned', 'RSS']
      },
      {
        name: 'The Conversation UK',
        url: 'https://theconversation.com/uk',
        domain: 'theconversation.com',
        rss: 'https://theconversation.com/uk/articles.atom',
        summary: 'Independent, non-profit news analysis written by university researchers and edited by journalists under Creative Commons.',
        tags: ['Free', 'Ad-Free', 'Non-Profit', 'RSS']
      }
    ]
  },
  {
    id: 'bbc-world-service',
    bbcService: 'BBC World Service',
    bbcNote: 'International news, multilingual broadcasts, and global current affairs.',
    category: 'News',
    whyBetter:
      'Cross-reading multiple international public and independent broadcasters exposes regional perspectives and under-reported stories that a single London-headquartered newsroom routinely misses.',
    alternatives: [
      {
        name: 'DW (Deutsche Welle)',
        url: 'https://www.dw.com/',
        domain: 'dw.com',
        rss: 'https://rss.dw.com/rdf/rss-en-all',
        summary: 'Germany’s international public broadcaster publishing English text, live streams, and documentary reporting across Europe and the Global South.',
        tags: ['Free', 'Public Service', 'Ad-Free', 'RSS']
      },
      {
        name: 'France 24',
        url: 'https://www.france24.com/en/',
        domain: 'france24.com',
        rss: 'https://www.france24.com/en/rss',
        summary: 'French international public news network with strong coverage of European, Francophone, and African affairs.',
        tags: ['Free', 'Public Service', 'RSS']
      },
      {
        name: 'Al Jazeera English',
        url: 'https://www.aljazeera.com/',
        domain: 'aljazeera.com',
        rss: 'https://www.aljazeera.com/xml/rss/all.xml',
        summary: 'Global news network with deep on-the-ground bureaus across the Middle East, Africa, and South Asia.',
        tags: ['Free', 'Global Bureaus', 'RSS']
      }
    ]
  },
  {
    id: 'bbc-local-news',
    bbcService: 'BBC Local News / Local Radio',
    bbcNote: 'Regional English city reporting, council scrutiny, and community investigations.',
    category: 'News',
    whyBetter:
      'Cooperative local newsrooms and non-profit investigative hubs hold councils, landlords, and regional public bodies directly to account without cutting local beat reporters.',
    alternatives: [
      {
        name: 'The Bristol Cable',
        url: 'https://thebristolcable.org/',
        domain: 'thebristolcable.org',
        rss: 'https://thebristolcable.org/feed/',
        summary: '100% member-owned local investigative newspaper publishing all investigations free to read with zero corporate ads.',
        tags: ['Free', 'Co-op', 'Ad-Free', 'RSS']
      },
      {
        name: 'The Bureau of Investigative Journalism',
        url: 'https://www.thebureauinvestigates.com/',
        domain: 'thebureauinvestigates.com',
        summary: 'Non-profit UK investigative newsroom coordinating Bureau Local reporters on housing, councils, and public spending.',
        tags: ['Free', 'Non-Profit', 'Investigative']
      },
      {
        name: 'Bylines Network',
        url: 'https://bylinesnetwork.co.uk/',
        domain: 'bylinesnetwork.co.uk',
        rss: 'https://bylinesnetwork.co.uk/feed/',
        summary: 'Citizen-led regional UK publications covering local politics, NHS trusts, and community stories across England and Wales.',
        tags: ['Free', 'Independent', 'RSS']
      }
    ]
  },
  {
    id: 'bbc-parliament',
    bbcService: 'BBC Parliament / BBC Politics',
    bbcNote: 'Live Westminster debates, Select Committee hearings, UK election coverage, and political analysis.',
    category: 'News',
    whyBetter:
      'Official parliamentary stream archives, verbatim Hansard transcripts, MP voting trackers, and independent fact-checkers give you primary legislative records without punditry or spin.',
    alternatives: [
      {
        name: 'Parliamentlive.tv',
        url: 'https://parliamentlive.tv/',
        domain: 'parliamentlive.tv',
        summary: 'Official live and archived video streams from the House of Commons, House of Lords, and Select Committees.',
        tags: ['Free', 'Public Service', 'Live Stream']
      },
      {
        name: 'TheyWorkForYou',
        url: 'https://www.theyworkforyou.com/',
        domain: 'theyworkforyou.com',
        summary: 'Non-profit parliamentary monitor from mySociety tracking MP voting records, spoken debates, and written questions.',
        tags: ['Free', 'Non-Profit', 'Open Source']
      },
      {
        name: 'Hansard (UK Parliament)',
        url: 'https://hansard.parliament.uk/',
        domain: 'hansard.parliament.uk',
        summary: 'Official verbatim searchable transcripts of every debate and division in both Houses of Parliament.',
        tags: ['Free', 'Public Service', 'Primary Source']
      },
      {
        name: 'Full Fact',
        url: 'https://fullfact.org/',
        domain: 'fullfact.org',
        rss: 'https://fullfact.org/feed/',
        summary: 'Independent UK fact-checking charity auditing claims from politicians, government departments, and news outlets.',
        tags: ['Free', 'Non-Profit', 'RSS']
      }
    ]
  },
  {
    id: 'bbc-sounds',
    bbcService: 'BBC Sounds / BBC Radio',
    bbcNote: 'Live radio stations, catch-up broadcasts, mixes, and exclusive podcasts.',
    category: 'Audio',
    whyBetter:
      'BBC Sounds locks many streams and podcasts behind mandatory sign-ins and restricts RSS feeds for external podcast apps. Open radio directories and standard RSS feeds let you listen in any browser or open-source podcatcher with no account.',
    alternatives: [
      {
        name: 'Radio Garden',
        url: 'https://radio.garden/',
        domain: 'radio.garden',
        summary: 'Browser-based globe letting you tune directly into thousands of live local and community radio stations worldwide.',
        tags: ['Free', 'No Login']
      },
      {
        name: 'NTS Radio',
        url: 'https://www.nts.live/',
        domain: 'nts.live',
        summary: 'Independent, ad-free London and global online radio featuring curated music channels and deep genre archives.',
        tags: ['Free', 'Ad-Free', 'Independent']
      },
      {
        name: 'Podcast Index',
        url: 'https://podcastindex.org/',
        domain: 'podcastindex.org',
        summary: 'Open, censorship-resistant index of direct podcast RSS feeds compatible with any open-source podcast player.',
        tags: ['Free', 'Open Source', 'RSS']
      }
    ]
  },
  {
    id: 'bbc-bitesize',
    bbcService: 'BBC Bitesize',
    bbcNote: 'School revision guides, topic quizzes, and curriculum support for UK pupils.',
    category: 'Education',
    whyBetter:
      'Publicly funded lesson repositories and open-licensed textbooks provide complete structured sequences, downloadable slides, and peer-reviewed texts rather than brief revision summaries.',
    alternatives: [
      {
        name: 'Oak National Academy',
        url: 'https://www.thenational.academy/',
        domain: 'thenational.academy',
        summary: 'Independent UK public body providing free, teacher-built lessons, worksheets, and curriculum sequences across Key Stages 1–4.',
        tags: ['Free', 'Public Service', 'Open License']
      },
      {
        name: 'Khan Academy',
        url: 'https://www.khanacademy.org/',
        domain: 'khanacademy.org',
        summary: 'Non-profit learning platform with interactive practice exercises and clear explanations across maths, science, and computing.',
        tags: ['Free', 'Non-Profit', 'Ad-Free']
      },
      {
        name: 'OpenStax',
        url: 'https://openstax.org/',
        domain: 'openstax.org',
        summary: 'Rice University non-profit publishing peer-reviewed, openly licensed textbooks for secondary and university courses as free PDFs and web pages.',
        tags: ['Free', 'Open Source', 'Non-Profit']
      }
    ]
  },
  {
    id: 'bbc-openlearn',
    bbcService: 'BBC OpenLearn / BBC Teach',
    bbcNote: 'Lifelong learning modules, classroom clips, and introductory academic primers.',
    category: 'Education',
    whyBetter:
      'University-run open courseware and public-domain libraries offer full syllabi, lecture notes, problem sets, and complete primary texts rather than shortened broadcast tie-ins.',
    alternatives: [
      {
        name: 'OpenLearn (The Open University)',
        url: 'https://www.open.edu/openlearn/',
        domain: 'open.edu',
        summary: 'Over 1,000 free, self-paced courses and study units directly from The Open University across arts, STEM, and languages.',
        tags: ['Free', 'Public Service']
      },
      {
        name: 'MIT OpenCourseWare',
        url: 'https://ocw.mit.edu/',
        domain: 'ocw.mit.edu',
        summary: 'Free, openly licensed publication of full MIT course syllabi, lecture notes, exams, and video lectures with no registration.',
        tags: ['Free', 'Open License', 'Ad-Free']
      },
      {
        name: 'Project Gutenberg',
        url: 'https://www.gutenberg.org/',
        domain: 'gutenberg.org',
        summary: 'Volunteer-curated library of more than 70,000 public-domain books in plain text, HTML, and EPUB formats.',
        tags: ['Free', 'Public Domain', 'Non-Profit']
      }
    ]
  },
  {
    id: 'bbc-earth-future',
    bbcService: 'BBC Earth / BBC Future',
    bbcNote: 'Popular science, natural history features, and long-form essays on technology and society.',
    category: 'Education',
    whyBetter:
      'Independent non-profit science magazines and open data institutes link directly to peer-reviewed studies, publish downloadable datasets, and spend time on complex ideas without clickbait framing.',
    alternatives: [
      {
        name: 'Quanta Magazine',
        url: 'https://www.quantamagazine.org/',
        domain: 'quantamagazine.org',
        rss: 'https://www.quantamagazine.org/feed/',
        summary: 'Editorially independent, ad-free publication covering breakthroughs in mathematics, physics, biology, and computer science.',
        tags: ['Free', 'Ad-Free', 'Non-Profit', 'RSS']
      },
      {
        name: 'Our World in Data',
        url: 'https://ourworldindata.org/',
        domain: 'ourworldindata.org',
        rss: 'https://ourworldindata.org/atom.xml',
        summary: 'Open-access research and interactive charts tracking global climate, health, energy, and living-condition metrics with full CSV downloads.',
        tags: ['Free', 'Open Source', 'Non-Profit', 'Ad-Free', 'RSS']
      },
      {
        name: 'Aeon',
        url: 'https://aeon.co/',
        domain: 'aeon.co',
        rss: 'https://aeon.co/feed.rss',
        summary: 'Reader-supported digital magazine publishing thoughtful, unhurried essays on philosophy, science, history, and culture.',
        tags: ['Free', 'Non-Profit', 'RSS']
      }
    ]
  },
  {
    id: 'bbc-good-food',
    bbcService: 'BBC Good Food',
    bbcNote: 'Commercial recipe portal (now operated separately under Immediate Media) with user-rated dishes.',
    category: 'Food',
    whyBetter:
      'Independent culinary publications test recipes thoroughly, explain the food science behind substitutions, track ingredient budgets honestly, and avoid turning every recipe page into an auto-playing ad carousel.',
    alternatives: [
      {
        name: 'Serious Eats',
        url: 'https://www.seriouseats.com/',
        domain: 'seriouseats.com',
        summary: 'Evidence-driven recipe archive featuring side-by-side technique testing, clear ratios, and step-by-step culinary explanations.',
        tags: ['Free', 'Tested Recipes']
      },
      {
        name: 'Budget Bytes',
        url: 'https://www.budgetbytes.com/',
        domain: 'budgetbytes.com',
        rss: 'https://www.budgetbytes.com/feed/',
        summary: 'Independent recipe site with transparent per-recipe and per-serving cost breakdowns for practical everyday cooking.',
        tags: ['Free', 'Independent', 'RSS']
      },
      {
        name: 'Smitten Kitchen',
        url: 'https://smittenkitchen.com/',
        domain: 'smittenkitchen.com',
        rss: 'https://smittenkitchen.com/feed/',
        summary: 'Long-running independent home-cooking archive with reliable, approachable recipes, clean print views, and RSS support.',
        tags: ['Free', 'Independent', 'RSS']
      }
    ]
  },
  {
    id: 'bbc-iplayer',
    bbcService: 'BBC iPlayer',
    bbcNote: 'UK-geoblocked streaming catch-up and live TV service requiring a BBC account and TV licence.',
    category: 'Video',
    whyBetter:
      'Independent UK public-service broadcasters, free film archives, and public-domain collections let you stream drama, documentaries, and historic cinema without paying a TV licence fee for on-demand viewing.',
    alternatives: [
      {
        name: 'Channel 4',
        url: 'https://www.channel4.com/',
        domain: 'channel4.com',
        summary: 'Publicly owned UK broadcaster streaming original drama, investigative documentaries, and Film4 picks free of a TV licence fee.',
        tags: ['Free', 'Public Service', 'Free Account', 'UK Only']
      },
      {
        name: 'BFI Player (Free Archive)',
        url: 'https://player.bfi.org.uk/free',
        domain: 'player.bfi.org.uk',
        summary: 'British Film Institute free collection offering thousands of restored British documentaries, newsreels, and regional short films.',
        tags: ['Free', 'Non-Profit', 'UK Only']
      },
      {
        name: 'Internet Archive Moving Image Archive',
        url: 'https://archive.org/details/movies',
        domain: 'archive.org',
        summary: 'Non-profit digital library hosting public-domain films, classic broadcasts, educational reels, and open Creative Commons video.',
        tags: ['Free', 'Non-Profit', 'Public Domain']
      }
    ]
  },
  {
    id: 'bbc-news-channel',
    bbcService: 'BBC News Channel (Live TV & Video)',
    bbcNote: '24-hour rolling UK and world news television stream, video clips, and live briefings.',
    category: 'Video',
    whyBetter:
      'Major UK and international broadcasters stream their full 24/7 live television feeds free on their websites and official YouTube channels with no UK TV licence, no BBC sign-in wall, and broad smart-TV and mobile compatibility.',
    alternatives: [
      {
        name: 'Sky News (Watch Live)',
        url: 'https://news.sky.com/watch-live',
        domain: 'news.sky.com',
        summary: 'Free 24/7 live UK and global news broadcast streamed directly on the Sky News website without an account or TV licence.',
        tags: ['Free', 'Live Stream', 'No Login']
      },
      {
        name: 'Sky News on YouTube',
        url: 'https://www.youtube.com/@SkyNews',
        domain: 'youtube.com',
        summary: 'Official 24/7 YouTube live stream alongside rolling UK news clips, interviews, and special reports on any device.',
        tags: ['Free', 'Live Stream', 'YouTube']
      },
      {
        name: 'Channel 4 News (YouTube)',
        url: 'https://www.youtube.com/@Channel4News',
        domain: 'youtube.com',
        summary: 'Full daily evening news programmes, investigative video reports, and long-form political interviews from an independent UK public broadcaster.',
        tags: ['Free', 'Public Service', 'YouTube']
      },
      {
        name: 'Al Jazeera English (YouTube)',
        url: 'https://www.youtube.com/@aljazeeraenglish',
        domain: 'youtube.com',
        summary: 'Uninterrupted 24/7 live international broadcast and documentary video archive with deep global bureau reporting.',
        tags: ['Free', 'Live Stream', 'YouTube']
      }
    ]
  },
  {
    id: 'bbc-sport',
    bbcService: 'BBC Sport',
    bbcNote: 'Live match scores, football tables, cricket coverage, and UK sports headlines.',
    category: 'Sport',
    whyBetter:
      'Dedicated sport trackers and specialist journalism desks offer faster live match stats, deeper tactical reporting, cleaner league tables, and broader coverage of women’s, lower-league, and international competitions.',
    alternatives: [
      {
        name: 'FotMob',
        url: 'https://www.fotmob.com/',
        domain: 'fotmob.com',
        summary: 'Fast, cleanly structured football match centre with live scores, lineups, expected-goals data, and fixtures across global leagues.',
        tags: ['Free', 'Fast Scores']
      },
      {
        name: 'The Guardian Sport',
        url: 'https://www.theguardian.com/uk/sport',
        domain: 'theguardian.com',
        rss: 'https://www.theguardian.com/uk/sport/rss',
        summary: 'Long-form sports journalism, minute-by-minute live text commentary, and podcasts with zero article paywalls.',
        tags: ['Free', 'Trust-Owned', 'RSS']
      },
      {
        name: 'ESPNcricinfo',
        url: 'https://www.espncricinfo.com/',
        domain: 'espncricinfo.com',
        summary: 'Comprehensive ball-by-ball cricket scorecards, historical player databases, and specialist international match analysis.',
        tags: ['Free', 'Specialist Archive']
      }
    ]
  },
  {
    id: 'bbc-wales',
    bbcService: 'BBC Wales / BBC Cymru',
    bbcNote: 'Welsh national news, Senedd reporting, English-language and Cymraeg TV and radio.',
    category: 'UK Nations',
    whyBetter:
      'Independent Welsh newsrooms and Wales’s dedicated public-service broadcaster deliver deeper scrutiny of Senedd policy, local councils, and Welsh-language culture without treating Wales as a regional afterthought.',
    alternatives: [
      {
        name: 'Nation.Cymru',
        url: 'https://nation.cymru/',
        domain: 'nation.cymru',
        rss: 'https://nation.cymru/feed/',
        summary: 'Independent, reader-funded news service covering Welsh politics, public services, and culture across Wales.',
        tags: ['Free', 'Independent', 'Non-Profit', 'RSS']
      },
      {
        name: 'Golwg360',
        url: 'https://golwg.360.cymru/',
        domain: 'golwg.360.cymru',
        summary: 'Independent Welsh-language daily news portal reporting on Wales, Westminster, the arts, and Welsh sport.',
        tags: ['Free', 'Cymraeg', 'Independent']
      },
      {
        name: 'S4C Clic',
        url: 'https://www.s4c.cymru/clic',
        domain: 's4c.cymru',
        summary: 'Wales’s independent public-service Welsh-language TV channel streaming live broadcasts, drama, and documentaries with English subtitles.',
        tags: ['Free', 'Public Service', 'Live Stream', 'UK Only']
      },
      {
        name: 'ITV Cymru Wales',
        url: 'https://www.itv.com/news/wales',
        domain: 'itv.com',
        summary: 'Free Welsh regional news reporting, video bulletins, and Senedd political coverage across Wales.',
        tags: ['Free', 'Video Clips', 'UK Only']
      }
    ]
  },
  {
    id: 'bbc-scotland',
    bbcService: 'BBC Scotland / BBC Alba',
    bbcNote: 'Scottish news, Holyrood politics, Scottish TV catch-up, and Gaelic broadcasting.',
    category: 'UK Nations',
    whyBetter:
      'Scotland has independent citizen publications, dedicated Holyrood reporting, and free-to-air national broadcasters that cover Scottish politics, sport, and communities directly without a paywall.',
    alternatives: [
      {
        name: 'Bylines Scotland',
        url: 'https://bylines.scot/',
        domain: 'bylines.scot',
        rss: 'https://bylines.scot/feed/',
        summary: 'Independent Scottish citizen journalism covering Holyrood, local communities, and public affairs free of charge.',
        tags: ['Free', 'Independent', 'RSS']
      },
      {
        name: 'STV News',
        url: 'https://news.stv.tv/',
        domain: 'news.stv.tv',
        rss: 'https://news.stv.tv/feed',
        summary: 'Free Scottish national and regional news desk covering Holyrood, local communities, and breaking video reports.',
        tags: ['Free', 'Video Clips', 'RSS']
      },
      {
        name: 'STV Player',
        url: 'https://player.stv.tv/',
        domain: 'player.stv.tv',
        summary: 'Free-to-watch Scottish live TV and catch-up streaming covering drama, documentaries, news, and Scottish sport.',
        tags: ['Free', 'Live Stream', 'Free Account', 'UK Only']
      },
      {
        name: 'Bella Caledonia',
        url: 'https://bellacaledonia.org.uk/',
        domain: 'bellacaledonia.org.uk',
        rss: 'https://bellacaledonia.org.uk/feed/',
        summary: 'Independent Scottish magazine publishing political analysis, cultural essays, and commentary with direct RSS feeds.',
        tags: ['Free', 'Independent', 'RSS']
      }
    ]
  },
  {
    id: 'bbc-northern-ireland',
    bbcService: 'BBC Northern Ireland',
    bbcNote: 'Northern Ireland news, Stormont politics, regional video bulletins, and local commentary.',
    category: 'UK Nations',
    whyBetter:
      'Independent Northern Ireland investigative desks, cross-border public broadcasters, and community political forums provide nuanced Stormont and cross-island context without single-outlet framing.',
    alternatives: [
      {
        name: 'The Detail',
        url: 'https://www.thedetail.tv/',
        domain: 'thedetail.tv',
        summary: 'Independent, non-profit investigative journalism hub in Northern Ireland focused on public data, justice, and social affairs.',
        tags: ['Free', 'Non-Profit', 'Investigative']
      },
      {
        name: 'UTV (ITV News Northern Ireland)',
        url: 'https://www.itv.com/news/utv',
        domain: 'itv.com',
        summary: 'Free Northern Ireland news reporting, Stormont updates, and regional broadcast video clips.',
        tags: ['Free', 'Video Clips', 'UK Only']
      },
      {
        name: 'Slugger O’Toole',
        url: 'https://sluggerotoole.com/',
        domain: 'sluggerotoole.com',
        rss: 'https://sluggerotoole.com/feed/',
        summary: 'Long-running independent Northern Ireland political blog and civic commentary forum with open RSS feeds.',
        tags: ['Free', 'Independent', 'RSS']
      },
      {
        name: 'RTÉ Player',
        url: 'https://www.rte.ie/player/',
        domain: 'rte.ie',
        summary: 'Ireland’s public-service broadcaster offering free live news and selected all-island programmes accessible across the island.',
        tags: ['Free', 'Public Service', 'Live Stream']
      }
    ]
  },
  {
    id: 'bbc-childrens',
    bbcService: 'BBC Children’s (CBBC / CBeebies)',
    bbcNote: 'Children’s TV, interactive games, audio stories, and early-years activities.',
    category: 'Children',
    whyBetter:
      'Non-profit creative coding communities, public-service space clubs, and dedicated UK children’s radio deliver ad-free, educational play without commercial merchandising loops or account gates.',
    alternatives: [
      {
        name: 'MIT Scratch',
        url: 'https://scratch.mit.edu/',
        domain: 'scratch.mit.edu',
        summary: 'Free, open-source creative coding platform from MIT where children build interactive stories, games, and animations.',
        tags: ['Free', 'Open Source', 'Non-Profit', 'Ad-Free']
      },
      {
        name: 'Khan Academy Kids',
        url: 'https://learn.khanacademy.org/khan-academy-kids/',
        domain: 'khanacademy.org',
        summary: '100% free, ad-free early-learning activities covering reading, phonics, maths, and logic for ages 2–8.',
        tags: ['Free', 'Non-Profit', 'Ad-Free']
      },
      {
        name: 'Fun Kids UK',
        url: 'https://www.funkidslive.com/',
        domain: 'funkidslive.com',
        summary: 'Free UK children’s live radio station and podcast network featuring science shows, stories, and music.',
        tags: ['Free', 'Live Radio', 'No Login']
      },
      {
        name: 'NASA Kids’ Club',
        url: 'https://www.nasa.gov/learning-resources/nasa-kids-club/',
        domain: 'nasa.gov',
        summary: 'Ad-free, public-service space exploration games, missions, and science activities for primary-age learners.',
        tags: ['Free', 'Public Service', 'Ad-Free']
      }
    ]
  }
];
