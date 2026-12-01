#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const TIMEOUT_MS = 10000;
const CONCURRENCY = 4;
const USER_AGENT =
  'Mozilla/5.0 (compatible; DirectoryLinkChecker/1.0)';
const BOT_CHALLENGE_STATUSES = new Set([402, 403, 429, 503]);

function loadEntries() {
  const dataPath = path.join(__dirname, 'data.js');
  const code = fs.readFileSync(dataPath, 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox);
  if (!Array.isArray(sandbox.window.BBC_ALTERNATIVES)) {
    throw new Error('window.BBC_ALTERNATIVES is not an array');
  }
  return sandbox.window.BBC_ALTERNATIVES;
}

function collectUrls(entries) {
  const targets = [];
  for (const entry of entries) {
    for (const alt of entry.alternatives) {
      targets.push({
        service: entry.bbcService,
        name: alt.name,
        kind: 'web',
        url: alt.url
      });
      if (alt.rss) {
        targets.push({
          service: entry.bbcService,
          name: alt.name,
          kind: 'rss',
          url: alt.rss
        });
      }
    }
  }
  return targets;
}

async function fetchWithMethod(url, method) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method,
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'text/html,application/xhtml+xml,application/xml,application/rss+xml;q=0.9,*/*;q=0.8'
      }
    });
    return { status: res.status, ok: res.ok, finalUrl: res.url };
  } finally {
    clearTimeout(timer);
  }
}

async function checkTarget(target) {
  try {
    let result = await fetchWithMethod(target.url, 'HEAD');
    if (result.status === 405 || result.status === 403 || result.status === 400) {
      result = await fetchWithMethod(target.url, 'GET');
    }
    return { ...target, ...result, error: null };
  } catch (err) {
    try {
      const result = await fetchWithMethod(target.url, 'GET');
      return { ...target, ...result, error: null };
    } catch (getErr) {
      return {
        ...target,
        status: 0,
        ok: false,
        finalUrl: target.url,
        error: getErr.name === 'AbortError' ? 'Timeout' : getErr.message
      };
    }
  }
}

async function runPool(items, worker, limit) {
  const results = new Array(items.length);
  let index = 0;

  async function next() {
    while (index < items.length) {
      const current = index++;
      results[current] = await worker(items[current]);
    }
  }

  const workers = [];
  for (let i = 0; i < Math.min(limit, items.length); i++) {
    workers.push(next());
  }
  await Promise.all(workers);
  return results;
}

async function main() {
  const entries = loadEntries();
  const targets = collectUrls(entries);
  console.log(`Checking ${targets.length} URLs across ${entries.length} BBC services...\n`);

  const results = await runPool(targets, checkTarget, CONCURRENCY);
  const warnings = [];
  const failures = [];

  for (const r of results) {
    const isBotChallenge = !r.ok && BOT_CHALLENGE_STATUSES.has(r.status);
    const tag = r.ok ? 'OK  ' : isBotChallenge ? 'WARN' : 'FAIL';
    const statusLabel = r.status ? String(r.status) : 'ERR ';
    console.log(`[${tag}] ${statusLabel} (${r.kind}) ${r.name} -> ${r.url}`);
    if (isBotChallenge) {
      warnings.push(r);
    } else if (!r.ok) {
      failures.push(r);
    }
  }

  const passedCount = results.length - warnings.length - failures.length;
  console.log(
    `\nSummary: ${passedCount} passed, ${warnings.length} bot-challenge warnings (verify in browser), ${failures.length} failed.`
  );
  if (warnings.length > 0) {
    console.log('\nBot-challenge warnings (WAF/CDN blocked automated fetch):');
    for (const w of warnings) {
      console.log(`- ${w.service} / ${w.name} (${w.kind}): ${w.url} -> HTTP ${w.status}`);
    }
  }
  if (failures.length > 0) {
    console.log('\nFailures:');
    for (const f of failures) {
      console.log(`- ${f.service} / ${f.name} (${f.kind}): ${f.url} -> ${f.error || 'HTTP ' + f.status}`);
    }
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
