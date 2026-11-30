import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import markdownHandler from '../api/markdown.js';
import { BOOKING_URL } from '../site-routes.js';
import {
  getMarkdownNotFound,
  getMarkdownPage,
  negotiateRepresentation,
  PUBLIC_PAGE_PATHS,
  VARY_HEADER
} from '../agent-readiness.js';

const projectRoot = path.resolve(import.meta.dirname, '..');

function visibleText(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z0-9#]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function readProjectFile(relativePath) {
  return readFile(path.join(projectRoot, relativePath), 'utf8');
}

function invokeMarkdownHandler({ accept = 'text/markdown', pathname = '/', method = 'GET' } = {}) {
  const headers = new Map();
  let statusCode = 200;
  let body = '';
  const request = {
    method,
    headers: { accept, host: 'unravelcounselling.com' },
    query: { path: pathname }
  };
  const response = {
    setHeader(name, value) { headers.set(name.toLowerCase(), value); },
    status(value) { statusCode = value; return this; },
    send(value) { body = value; return this; },
    end() { return this; }
  };

  return Promise.resolve(markdownHandler(request, response)).then(() => ({ statusCode, headers, body }));
}

test('Accept negotiation honors q-values, wildcards, and unsupported types', () => {
  assert.equal(negotiateRepresentation('text/markdown'), 'markdown');
  assert.equal(negotiateRepresentation('text/markdown, text/html;q=0.8'), 'markdown');
  assert.equal(negotiateRepresentation('text/html, text/markdown;q=0.5'), 'html');
  assert.equal(negotiateRepresentation('text/*'), 'html');
  assert.equal(negotiateRepresentation('*/*'), 'html');
  assert.equal(negotiateRepresentation('application/json'), null);
  assert.equal(negotiateRepresentation('text/markdown;q=0, text/html;q=0'), null);
});

test('every public page has a useful Markdown representation', () => {
  for (const pathname of PUBLIC_PAGE_PATHS) {
    const markdown = getMarkdownPage(pathname);
    assert.ok(markdown?.startsWith('# '), `${pathname} needs an H1`);
    assert.match(markdown, /\n## /, `${pathname} needs a section heading`);
    assert.ok(markdown.length >= 300, `${pathname} Markdown is too thin`);
    assert.match(markdown, /https:\/\/unravelcounselling\.com\//, `${pathname} needs a recovery link`);
  }
});

test('Markdown responses include the correct media type and cache variance', async () => {
  const response = await invokeMarkdownHandler({ pathname: '/about/' });
  assert.equal(response.statusCode, 200);
  assert.equal(response.headers.get('content-type'), 'text/markdown; charset=utf-8');
  assert.equal(response.headers.get('vary'), VARY_HEADER);
  assert.match(String(response.body), /^# What to expect from counselling at Unravel\./);
});

test('editorial pages share their visible additions and contextual links with agents', async () => {
  const samples = {
    '/': [
      ['Follow this example across two ERP appointments', '/erp-therapy-bc/#email-example'],
      ['Prepare for the free consultation', '/about/#consultation-prep'],
      ['Read an example about faith and OCD', '/ocd-therapy-vancouver/#culture-and-family'],
      ['See an example of ACT in a session', '/act-therapy-bc/#act-in-sessions'],
      ['You’ll need to be physically in British Columbia when we meet.'],
      ['What does counselling cost, and can I use my benefits?']
    ],
    '/about/': [
      ['How to prepare for your free consultation'],
      ['You can keep any notes to yourself'],
      ['The consultation is about counselling fit and practical questions.']
    ],
    '/erp-therapy-bc/': [
      ['In one appointment, agree what needs checking'],
      ['What does your job require you to check before you send this kind of email?'],
      ['At the next appointment, find out where the checking went'],
      ['A work detail changes.'],
      ['The checking moves into their head.'],
      ['Sometimes the plan itself starts to feel like a rule.'],
      ['What we review after you try an ERP step'],
      ['You can bring what you remember.'],
      ['Paid sessions are live, one-to-one video appointments.'],
      ['See the options for counselling, formal assessment and other support', '/ocd-therapy-vancouver/#ocd-care-options'],
      ['What does ERP therapy cost?'],
      ['CAD $145 for 50 minutes'],
      ['CAD $190 for 90 minutes']
    ],
    '/ocd-therapy-vancouver/': [
      ['When reassurance only helps for a moment'],
      ['If a planned step feels too hard'],
      ['Follow an example across two ERP appointments', '/erp-therapy-bc/#email-example'],
      ['When doubt gets tangled up in a daily prayer'],
      ['In this example, someone’s evening prayer'],
      ['What kind of OCD care are you looking for?'],
      ['prepare for the free consultation', '/about/#consultation-prep'],
      ['Questions to ask when choosing an OCD therapist'],
      ['counsellor profile lists my education, training and current professional status', '/counsellor/#training'],
      ['Can I use my benefits for OCD counselling?'],
      ['CAD $145'],
      ['CAD $190']
    ],
    '/act-therapy-bc/': [
      ['When you want to help and also need a break'],
      ['At the next appointment, ask how it went'],
      ['We could set the exercise aside and talk through the choice in ordinary language.'],
      ['What acceptance means when something needs to change'],
      ['You can notice a thought without agreeing with it.'],
      ['broader review of mental and behavioural health studies'],
      ['See an example of how an ERP plan can change', '/erp-therapy-bc/#email-example'],
      ['cognitive behavioural therapy (CBT)'],
      ['Paid sessions are live, one-to-one video appointments.'],
      ['physically in British Columbia when we meet'],
      ['The six processes of ACT in everyday language'],
      ['Read about my training and professional status', '/counsellor/#training'],
      ['Prepare for the free consultation', '/about/#consultation-prep'],
      ['CAD $145 for 50 minutes'],
      ['CAD $190 for 90 minutes']
    ]
  };

  for (const [route, entries] of Object.entries(samples)) {
    const html = await readProjectFile(route === '/' ? 'index.html' : `public${route}index.html`);
    const response = await invokeMarkdownHandler({ pathname: route });
    assert.equal(response.statusCode, 200);
    if (route !== '/about/') {
      const exampleLabel = /\b(?:fictional|fuctional) examples?\b/i;
      assert.doesNotMatch(html, exampleLabel, `${route}: HTML uses the requested example wording`);
      assert.doesNotMatch(response.body, exampleLabel, `${route}: Markdown uses the requested example wording`);
    }
    assert.ok(html.includes(BOOKING_URL) && response.body.includes(BOOKING_URL), `${route}: both versions expose the official booking link`);
    for (const [text, href] of entries) {
      assert.ok(html.includes(text), `${route}: HTML includes "${text}"`);
      assert.ok(response.body.includes(text), `${route}: Markdown includes "${text}"`);
      if (href) {
        assert.ok(html.includes(`href="${href}"`));
        assert.ok(response.body.includes(`[${text}](https://unravelcounselling.com${href})`));
        const [page, fragment] = href.split('#');
        const destination = await readProjectFile(`public${page}index.html`);
        assert.ok(destination.includes(`id="${fragment}"`));
      }
    }
  }
});

test('agent 404 and 406 responses use real error statuses', async () => {
  const notFound = await invokeMarkdownHandler({ pathname: '/this-page-does-not-exist/' });
  assert.equal(notFound.statusCode, 404);
  assert.match(String(notFound.body), /llms\.txt/);
  assert.match(String(notFound.body), /sitemap\.xml/);

  const unacceptable = await invokeMarkdownHandler({ pathname: '/', accept: 'text/markdown;q=0, text/html;q=0' });
  assert.equal(unacceptable.statusCode, 406);
  assert.equal(unacceptable.headers.get('vary'), VARY_HEADER);
});

test('static homepage has meaningful, hierarchical no-JavaScript content', async () => {
  const html = await readProjectFile('index.html');
  const main = html.match(/<main\b[^>]*id="main"[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';
  assert.equal((main.match(/<h1\b/gi) || []).length, 1);
  assert.ok((main.match(/<h2\b/gi) || []).length >= 3);
  assert.ok((main.match(/<h3\b/gi) || []).length >= 3);
  assert.ok(visibleText(main).length >= 1500);
  assert.match(html, /id="possibilities"/);
  assert.match(html, /href="\/ocd-therapy-vancouver\/"/);
  assert.match(html, /href="\/anxiety-counselling-bc\/"/);
  assert.match(html, /href="\/about\/"/);
});

test('Organization schema identifies the practice and its BC service area', async () => {
  const html = await readProjectFile('index.html');
  const jsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i)?.[1];
  assert.ok(jsonLd);
  const data = JSON.parse(jsonLd);
  const organization = data['@graph'].find((item) => item['@type'] === 'Organization');
  assert.equal(organization.name, 'Unravel Counselling');
  assert.equal(organization.areaServed['@type'], 'AdministrativeArea');
  assert.equal(organization.areaServed.name, 'British Columbia');
  assert.equal(organization.url, 'https://unravelcounselling.com/');
});

test('About, Contact, and Privacy are substantial trust anchors', async () => {
  for (const route of ['about', 'contact', 'privacy']) {
    const html = await readProjectFile(`public/${route}/index.html`);
    assert.match(html, /<h1\b/i);
    assert.ok(visibleText(html).length >= 500, `/${route}/ needs at least 500 visible characters`);
    assert.match(html, new RegExp(`https://unravelcounselling\\.com/${route}/`));
  }
});

test('Vercel routes Markdown requests without changing ordinary browser routing', async () => {
  const config = JSON.parse(await readProjectFile('vercel.json'));
  const hostRoute = config.routes[0];
  assert.ok(hostRoute.has?.some(condition => condition.type === 'host' && condition.value === 'www.unravelcounselling.com'));
  assert.equal(hostRoute.status, 308);
  assert.equal('/about/'.replace(new RegExp(hostRoute.src), hostRoute.headers.Location), 'https://unravelcounselling.com/about/');
  const markdownRoutes = config.routes.filter((route) => route.dest?.startsWith('/api/markdown'));
  assert.equal(markdownRoutes.length, 2);
  assert.ok(markdownRoutes.every((route) => route.has?.some((condition) => condition.key === 'accept')));
  assert.ok(!config.rewrites.some((rewrite) => rewrite.destination.startsWith('/api/markdown')), 'negotiation must precede the filesystem rather than use a fallback rewrite');
  for (const pathname of PUBLIC_PAGE_PATHS) {
    const route = markdownRoutes.find(route => new RegExp(`^${route.src}$`).test(pathname));
    assert.ok(route, pathname);
    const destination = pathname.replace(new RegExp(`^${route.src}$`), route.dest);
    assert.equal(new URL(destination, 'https://unravelcounselling.com').searchParams.get('path'), pathname);
  }
  assert.ok(!markdownRoutes.some(route => new RegExp(`^${route.src}$`).test('/api/markdown')), 'the API must not rewrite into itself');
  assert.ok(config.headers.some((entry) => entry.headers?.some((header) => header.key === 'Vary' && header.value.includes('Accept'))));
  assert.ok(config.redirects.some((redirect) => redirect.source === '/about' && redirect.destination === 'https://unravelcounselling.com/about/'));
  assert.ok(!config.redirects.some((redirect) => redirect.source === '/about/'));
  assert.ok(config.rewrites.some((rewrite) => rewrite.source === '/about/' && rewrite.destination === '/about/index.html'));
});

test('all public page routes resolve to static HTML and are listed for agents', async () => {
  const sitemap = await readProjectFile('public/sitemap.xml');
  const llms = await readProjectFile('public/llms.txt');

  for (const pathname of PUBLIC_PAGE_PATHS) {
    const sourcePath = pathname === '/' ? 'index.html' : `public${pathname}index.html`;
    assert.ok((await readProjectFile(sourcePath)).includes('<html'));
    assert.match(sitemap, new RegExp(`<loc>https://unravelcounselling\\.com${pathname.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</loc>`));
  }

  assert.match(llms, /https:\/\/unravelcounselling\.com\/about\//);
  assert.match(llms, /https:\/\/unravelcounselling\.com\/contact\//);
});

test('dedicated-page navigation exposes About and keeps the required footer', async () => {
  for (const pathname of PUBLIC_PAGE_PATHS.filter((value) => value !== '/')) {
    const html = await readProjectFile(`public${pathname}index.html`);
    assert.match(html, /href="\/about\/">[^<]+<\/a>/);
    const footer = html.match(/<footer[\s\S]*?<\/footer>/i)?.[0] || '';
    assert.match(footer, /Unravel Counselling/);
    assert.match(footer, /href="\/contact\/">Contact</);
    assert.match(footer, /href="\/privacy\/">Privacy</);
    assert.match(footer, /theekshitha@unravelcounselling\.com/);
  }
});

test('the HTML 404 contains recovery links and is not masked by an app-shell rewrite', async () => {
  const html = await readProjectFile('public/404.html');
  const config = JSON.parse(await readProjectFile('vercel.json'));
  assert.match(html, /href="\/ocd-therapy-vancouver\/"/);
  assert.match(html, /href="\/contact\/"/);
  assert.match(getMarkdownNotFound(), /^# Page not found/);
  assert.ok(!config.rewrites.some((rewrite) => rewrite.source === '/:path*' && !rewrite.has));
});

test('preview serves discovery files and static assets with a trailing separator on its root', async () => {
  const { routingMiddleware } = await import('../scripts/preview-routing.mjs');
  const { fileURLToPath } = await import('node:url');
  const handler = routingMiddleware({ publicRoot: fileURLToPath(new URL('../public/', import.meta.url)) });
  for (const url of ['/llms.txt', '/sitemap.xml', '/assets/unravel-logo.webp', '/art-sources.html']) {
    let served = false;
    await handler({ url, headers: {} }, { setHeader() {} }, () => { served = true; });
    assert.equal(served, true, url);
  }
});
