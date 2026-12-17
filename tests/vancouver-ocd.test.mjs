import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { PAGES } from '../content/site-pages.js';
import { PRACTICE, COUNSELLOR_ID, BOOKING_URL } from '../site-routes.js';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const page = slug => read(slug ? 'public/' + slug + '/index.html' : 'index.html');
const main = slug => page(slug).split('<main')[1].split('</main>')[0];
test('published services and clinician have a contextual path to OCD care', () => {
  for (const slug of ['', 'counsellor', 'low-cost-counselling-bc', 'act-therapy-bc', 'about', 'erp-therapy-bc']) {
    assert.match(main(slug), /href="\/ocd-therapy-vancouver\/"/, slug);
  }
  const care = page('ocd-therapy-vancouver');
  const record = PAGES.find(p => p.path === '/ocd-therapy-vancouver/');
  assert.ok(care.includes('name="description" content="' + record.description + '"'));
  assert.ok(care.includes(COUNSELLOR_ID));
  assert.ok(care.includes(BOOKING_URL));
  assert.ok(care.includes('/blog/rumination-ocd/'));
  assert.ok(care.includes('/low-cost-counselling-bc/#estimate'));
  assert.ok(!care.includes('7 in 10 who completed'));
  assert.ok(main('counsellor').includes('/resources/choosing-an-ocd-therapist-bc.pdf'));
});

test('the monthly fee calculator uses the published prices and works for all 121 combinations', () => {
  const html = main('low-cost-counselling-bc');
  const fields = [...html.matchAll(/data-rate="(\d+)"/g)].map(m => ({
    dataset: { rate: m[1] }, options: [],
    add(option) { this.options.push(option); },
    addEventListener(name, handler) { this[name] = handler; }
  }));
  assert.deepEqual(fields.map(f => Number(f.dataset.rate)), PRACTICE.sessions.map(x => x.price));
  const output = {};
  const box = {hidden:true, querySelectorAll: () => fields, querySelector: () => output};
  runInNewContext(read('public/js/fee-estimate.js'), {
    document: { querySelector: () => box }, Option: class { constructor(text,value){this.value = value;} }
  });
  assert.equal(box.hidden, false);
  assert.equal(output.textContent, 'CAD $290');
  for (const field of fields) assert.equal(field.options.length, 11);
  for (const a of fields[0].options) for (const b of fields[1].options) {
    fields[0].value = a.value;
    fields[1].value = b.value;
    fields[Number(a.value) % 2].change();
    const amount = Number(a.value) * PRACTICE.sessions[0].price + Number(b.value) * PRACTICE.sessions[1].price;
    assert.equal(output.textContent, 'CAD $' + amount.toLocaleString('en-CA'));
  }
});
