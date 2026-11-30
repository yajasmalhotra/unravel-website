import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { getMarkdownPage, PUBLIC_PAGE_PATHS } from '../agent-readiness.js';
import handler from '../api/markdown.js';

const read = file => readFile(new URL(`../${file}`, import.meta.url), 'utf8');

test('every sitemap page has a discoverable, current agent summary', async () => {
  const sitemap = await read('public/sitemap.xml');
  const guide = await read('public/llms-full.txt');
  const discovery = await read('public/llms.txt');
  const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => new URL(match[1]).pathname);
  assert.deepEqual([...PUBLIC_PAGE_PATHS].sort(), paths.sort());
  assert.match(discovery, /Accept: text\/markdown/);
  assert.match(discovery, /https:\/\/unravelcounselling\.com\/llms-full\.txt/);
  for (const path of paths) {
    const markdown = getMarkdownPage(path);
    assert.ok(markdown, path);
    assert.ok(guide.includes(markdown), `${path} full guide must match the endpoint`);
    assert.ok(discovery.includes(`https://unravelcounselling.com${path}`), path);
    for (const match of markdown.matchAll(/\]\((.*?)\)/g)) {
      const url = new URL(match[1]);
      assert.equal(url.protocol, 'https:');
    }
  }
  assert.doesNotMatch(getMarkdownPage('/'), /Booking details will be added/);
  assert.match(getMarkdownPage('/'), /free 20-minute consultation/);
  assert.ok(getMarkdownPage('/counsellor/').includes('](https://unravelcounselling.janeapp.com/#staff_member/1)'));
});

test('every agent route supports GET and bodyless HEAD with correct headers', async () => {
  for (const path of PUBLIC_PAGE_PATHS) {
    for (const method of ['GET', 'HEAD']) {
      const headers = {};
      let status, body;
      const response = {
        setHeader(name, value) { headers[name] = value; },
        status(value) { status = value; return this; },
        send(value) { body = value; },
        end() { body = ''; }
      };
      await handler({ method, headers: { accept: 'text/markdown' }, query: { path } }, response);
      assert.equal(status, 200, path);
      assert.equal(headers['Content-Type'], 'text/markdown; charset=utf-8');
      assert.match(headers.Vary, /Accept/);
      assert.equal(body, method === 'HEAD' ? '' : getMarkdownPage(path));
    }
  }
});

test('llms.txt explains when and how to use the supported public resources', async () => {
  const index = await read('public/llms.txt');
  assert.match(index, /^# Unravel Counselling\n\n> [^\n]+\n/);
  assert.match(index, /HTTP GET[^\n]*`Accept: text\/markdown`/);
  const sections = index.split(/^## /m).slice(1);
  assert.equal(sections[0].split('\n')[0], 'When to use this');
  const validPaths = new Set([...PUBLIC_PAGE_PATHS, '/llms-full.txt']);
  for (const section of sections) {
    const entries = section.trim().split('\n').slice(1).filter(Boolean);
    assert.ok(entries.length > 0);
    for (const line of entries) {
      const link = line.match(/^- \[[^\]]+\]\((https:\/\/unravelcounselling\.com\/[^)]*)\)(?:: .+)?$/);
      assert.ok(link, line);
      assert.ok(validPaths.has(new URL(link[1]).pathname), line);
    }
  }
  for (const [path, purpose] of [
    ['/ocd-therapy-vancouver/', 'ERP'], ['/anxiety-counselling-bc/', 'worry'],
    ['/low-cost-counselling-bc/', 'fees'], ['/contact/', 'consultation']
  ]) {
    assert.ok(sections[0].split('\n').some(line => line.includes(path) && line.includes(purpose)), path);
  }
});
