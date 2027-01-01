// Run with "node --test review.test.cjs". Simulate the controls without a browser.
const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const html = readFileSync(join(__dirname, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]);

function lab() {
  const element = () => ({
    style: {}, children: [], attrs: {}, focus() {}, click() {},
    setAttribute(k, v) { this.attrs[k] = v; },
    append(child) { this.children.push(child); }
  });
  const controls = Object.fromEntries([...html.matchAll(/ id="(.*?)"/g)].map(m => [m[1], element()]));
  const document = {createElement: element, getElementById: id => controls[id]};
  // Execute only the two local scripts that ship with this exercise.
  let file;
  const url = {createObjectURL(blob) { file = blob; return 'blob:test'; }, revokeObjectURL() {}};
  const init = new Function('document', 'URL', 'setTimeout', '"use strict";\n' + scripts.join('\n') +
    '\nreturn { cases, options, rows: () => exportRows(reviews) };');
  return {...controls, ...init(document, url, fn => fn()), file: () => file};
}

test('each case has a distinct ID, two answers and a supported reference choice', () => {
  const { cases, options } = lab();
  assert.equal(cases.length, 6);
  assert.equal(new Set(cases.map(c => c.id)).size, cases.length);
  for (const c of cases) {
    assert.ok(c.a && c.b && c.a !== c.b && c.why && c.rewrite);
    assert.ok(Object.hasOwn(options, c.key));
  }
  assert.deepEqual(new Set(cases.map(c => c.key)), new Set(Object.keys(options)));
});

test('require both a preference and a non-empty reason before revealing feedback', () => {
  const ui = lab();
  assert.equal(ui.feedback.hidden, true);
  ui.choices.children[0].onclick();
  ui.note.value = '   ';
  ui.note.oninput();
  assert.equal(ui.check.disabled, true);
  ui.note.value = 'I chose A because it mentions points.';
  ui.note.oninput();
  assert.equal(ui.check.disabled, false);
  ui.check.onclick();
  assert.equal(ui.feedback.hidden, false);
  assert.equal(ui.rows()[0].matches, false);
  ui.choices.children[1].onclick();
  assert.equal(ui.feedback.hidden, true);
  assert.deepEqual(ui.rows(), []);
});

test('notes survive navigation, and edits remove a checked row until rechecked', () => {
  const ui = lab();
  for (const item of ui.cases) {
    ui.choices.children.find(b => b.value === item.key).onclick();
    ui.note.value = ' Review ' + item.id + ' ';
    ui.note.oninput();
    ui.check.onclick();
    ui.next.onclick();
  }
  assert.equal(ui.rows().length, 6);
  assert.ok(ui.rows().every(row => row.matches));
  assert.equal(ui.rows()[0].rationale, 'Review percent');
  assert.equal(ui.note.value, ' Review percent ');
  ui.note.value = 'Revised reason';
  ui.note.oninput();
  assert.equal(ui.rows().length, 5);
  ui.check.onclick();
  assert.equal(ui.rows()[0].rationale, 'Revised reason');
  assert.equal(ui.rows().length, 6);
});

test('JSON download includes only checked cases and preserves punctuation', async () => {
  const ui = lab();
  assert.equal(ui.export.disabled, true);
  ui.choices.children[1].onclick();
  ui.note.value = 'Use "60" as the base.\n15 ÷ 60 = 0.25';
  ui.note.oninput();
  ui.check.onclick();
  ui.next.onclick();
  ui.note.value = 'draft';
  ui.note.oninput();
  ui.export.onclick();
  assert.equal(ui.file().type, 'application/json');
  assert.deepEqual(JSON.parse(await ui.file().text()), ui.rows());
  assert.equal(ui.rows().length, 1);
});
