import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { PAGES } from '../content/site-pages.js';
import { BOOKING_URL, COUNSELLOR_ID, PAGE_PATHS, PRACTICE, SITE_ORIGIN, publishedPosts } from '../site-routes.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const fileFor = path => path === '/' ? `${root}index.html` : `${root}public${path}index.html`;
const read = path => readFileSync(fileFor(path), 'utf8');
const decode = value => value.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'");
// Every JSON-LD node on a page, whether in one @graph or in separate blocks.
const nodes = path => {
  const blocks = [...read(path).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.ok(blocks.length, `${path}: carries structured data`);
  return blocks.flatMap(match => {
    const data = JSON.parse(match[1].replace(/\\u003c/g, '<'));
    return data['@graph'] || [data];
  });
};
const nodeOfType = (path, type) => nodes(path).find(node => node['@type'] === type);
const practice = path => nodes(path).find(node => node['@id'] === `${SITE_ORIGIN}/#practice`);
const digits = value => String(value).replace(/\D/g, '');
const prices = PRACTICE.sessions.map(session => session.price);
const PRICE_RANGE = `${PRACTICE.currency} $${Math.min(...prices)}–$${Math.max(...prices)}`;

test('structured data quotes only the published session fees', () => {
  for (const path of PAGE_PATHS) {
    assert.equal(practice(path).priceRange, PRICE_RANGE, `${path}: price range matches the published fees`);
    for (const service of nodes(path).filter(node => node['@type'] === 'Service')) {
      assert.equal(service.availableChannel.serviceUrl, BOOKING_URL);
      assert.deepEqual(
        service.offers.map(offer => [offer.price, offer.priceCurrency]),
        PRACTICE.sessions.map(session => [session.price, PRACTICE.currency]),
        `${path}: offers match the published session fees`
      );
    }
  }
});

test('contact details are published consistently, or omitted entirely when unconfirmed', () => {
  for (const path of PAGE_PATHS) {
    const organization = practice(path);
    assert.equal(organization.email, PRACTICE.email, `${path}: practice email`);
    if (PRACTICE.telephone) {
      assert.equal(digits(organization.telephone), digits(PRACTICE.telephone), `${path}: telephone in structured data`);
      assert.ok(read(path).includes(`href="tel:${PRACTICE.telephone}"`), `${path}: telephone is visible and callable`);
    } else {
      assert.equal(organization.telephone, undefined, `${path}: no telephone asserted while unconfirmed`);
      assert.ok(!read(path).includes('tel:'), `${path}: no telephone rendered while unconfirmed`);
    }
    // The footer is shared, so every page carries the same contact route.
    assert.ok(read(path).includes(`mailto:${PRACTICE.email}`), `${path}: practice email in the footer`);
  }
});

test('the OCD themes guide is reachable from primary navigation on every page', () => {
  for (const path of PAGE_PATHS) {
    const html = read(path);
    const nav = html.match(/<nav class="(?:uc-)?desktop-nav"[\s\S]*?<\/nav>/);
    assert.ok(nav, `${path}: has primary navigation`);
    assert.ok(nav[0].includes('href="/ocd-types/"'), `${path}: desktop navigation links the themes guide`);
    const menu = html.slice(html.indexOf('id="site-menu"'));
    assert.ok(menu.slice(0, menu.indexOf('</nav>')).includes('href="/ocd-types/"'), `${path}: the phone menu links the themes guide`);
    const footer = html.match(/<nav (?:class="footer-nav" aria-label="Footer"|aria-label="Footer navigation")>[\s\S]*?<\/nav>/);
    assert.ok(footer?.[0].includes('href="/ocd-types/"'), `${path}: footer navigation links the themes guide`);
  }
});

test('the sitemap reports a real modification date for every listed page', () => {
  const sitemap = readFileSync(`${root}public/sitemap.xml`, 'utf8');
  const entries = [...sitemap.matchAll(/<url><loc>(.*?)<\/loc>(?:<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>)?<\/url>/g)];
  assert.equal(entries.length, PAGE_PATHS.length, 'every listed page is parsed');
  const today = new Date().toISOString().slice(0, 10);
  for (const [, loc, lastmod] of entries) {
    const path = loc.replace(SITE_ORIGIN, '');
    assert.ok(PAGE_PATHS.includes(path), `${path}: sitemap lists a live page`);
    assert.ok(lastmod, `${path}: has a lastmod`);
    assert.ok(lastmod <= today, `${path}: lastmod is not in the future`);
    const post = publishedPosts.find(entry => `/blog/${entry.slug}/` === path);
    // Articles must report their own date rather than the day the build ran.
    if (post) assert.equal(lastmod, post.modifiedAt || post.publishedAt, `${path}: date comes from the article`);
    else assert.equal(lastmod, PAGES.find(page => page.path === path).lastModified, `${path}: date is declared by its maintainer`);
  }
});

// The practice does not yet hold a registration, and the existing page guard
// forbids claiming one in copy. This extends the same rule to the markup: no
// credential may be asserted in structured data before it is actually held.
// Delete the pattern for a credential once the owner confirms it.
test('structured data claims no registration or certification the practice does not hold', () => {
  const forbidden = /EMDR[- ]certified|(?<!pre-)\blicensed counsellor|Registered Clinical Counsellor|\bRCC\b|hasCredential|alumniOf/i;
  for (const path of PAGE_PATHS) {
    assert.doesNotMatch(JSON.stringify(nodes(path)), forbidden, `${path}: no unheld credential in structured data`);
  }
});

test('the practice is linked to its other public presences, and the footer corroborates them', () => {
  const social = Object.entries(PRACTICE.social);
  for (const path of PAGE_PATHS) {
    const organization = practice(path);
    assert.deepEqual(organization.sameAs, Object.values(PRACTICE.social), path);
    assert.deepEqual(
      organization.identifier,
      { '@type': 'PropertyValue', propertyID: 'Google Knowledge Graph MID', value: PRACTICE.knowledgeGraphMid },
      `${path}: carries the Business Profile's Knowledge Graph id`
    );
    const person = nodes(path).find(node => node['@type'] === 'Person' && node['@id'] === COUNSELLOR_ID && node.jobTitle);
    if (person) assert.deepEqual(person.sameAs, PRACTICE.counsellorProfiles, `${path}: counsellor profile links`);
    // A sameAs target the page never links to is weak evidence, so each social
    // profile is also rendered as a visible rel="me" identity link.
    for (const [label, href] of social) {
      assert.ok(read(path).includes(`href="${href}" rel="me">${label}</a>`), `${path}: footer links ${label}`);
    }
  }
  assert.ok(nodeOfType('/counsellor/', 'Person'), 'the counsellor page describes the counsellor');
});

test('professional memberships are marked up as memberships, not certifications', () => {
  for (const path of PAGE_PATHS) {
    for (const person of nodes(path).filter(node => node['@type'] === 'Person' && node.memberOf)) {
      assert.deepEqual(person.memberOf.map(node => node.name), [...PRACTICE.memberships], `${path}: memberships match the counsellor page`);
      for (const node of person.memberOf) assert.equal(node['@type'], 'Organization', path);
    }
  }
  assert.ok(nodeOfType('/counsellor/', 'Person').memberOf, 'the counsellor page marks up the memberships');
  const profile = decode(read('/counsellor/'));
  for (const name of PRACTICE.memberships) assert.ok(profile.includes(name.split(' (')[0]), `profile states ${name}`);
});

// The owner wants the master's mentioned as completed, never as conferred.
test('the master’s degree is always described with conferral pending', () => {
  const mention = /master(?:’|')s|Master of Arts|\bMA\b/g;
  const qualified = /completed (?:a master(?:’|')s|an MA) in Counselling Psychology \((?:degree )?conferral pending\)/g;
  const conferred = /Theekshitha Vadladi,?\s+M\.?A\.?\b|holds a master(?:’|')s|master(?:’|')s degree in/i;
  const guide = readFileSync(`${root}public/llms-full.txt`, 'utf8');
  for (const [name, text] of [...PAGE_PATHS.map(path => [path, decode(read(path))]), ['llms-full.txt', guide]]) {
    assert.doesNotMatch(text, conferred, `${name}: must not imply degree conferral`);
    assert.equal((text.match(mention) || []).length, (text.match(qualified) || []).length, `${name}: every mention says conferral is pending`);
  }
  const stated = new RegExp(qualified.source, 'i');
  assert.match(read('/counsellor/'), stated);
  assert.match(read('/counsellor/'), /pre-licensed/i);
  assert.match(guide, stated, 'machine summary states the pending conferral');
});

test('every page and article publisher describe the same online practice and confirmed locality', () => {
  const home = practice('/');
  for (const path of PAGE_PATHS) {
    const org = practice(path);
    for (const field of ['@type', 'name', 'url', 'email', 'logo', 'priceRange']) assert.deepEqual(org[field], home[field], `${path}: ${field}`);
    assert.deepEqual(org.address, {
      '@type': 'PostalAddress', addressLocality: 'Vancouver', addressRegion: 'BC', addressCountry: 'CA'
    }, path);
    assert.equal(org.areaServed.name, 'British Columbia', path);
    const article = nodeOfType(path, 'BlogPosting');
    if (article) assert.equal(article.publisher['@id'], `${SITE_ORIGIN}/#practice`, `${path}: the practice publishes the article`);
  }
});
