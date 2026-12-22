import assert from 'node:assert/strict';
import test from 'node:test';

import { buildMarkdownSummary, parseList } from '../lib/analysis.js';
import { loadDraft, saveDraft } from '../lib/storage.js';

function withMockWindow(impl, fn) {
  const prevWindow = globalThis.window;
  const prevStorage = globalThis.localStorage;
  globalThis.window = {};
  globalThis.localStorage = impl;
  try {
    fn();
  } finally {
    if (prevWindow === undefined) delete globalThis.window;
    else globalThis.window = prevWindow;
    if (prevStorage === undefined) delete globalThis.localStorage;
    else globalThis.localStorage = prevStorage;
  }
}

test('parseList coerces array items to strings before filtering empty strings', () => {
  // Documents current `.map(String).filter(Boolean)` order in frontend/lib/analysis.js:
  // `null` becomes the non-empty string "null" instead of being filtered out.
  assert.deepEqual(parseList(['Python', '', null, 42, 'Docker']), [
    'Python',
    'null',
    '42',
    'Docker',
  ]);
});

test('parseList parses JSON array strings', () => {
  assert.deepEqual(parseList('["PyTorch", "SQL"]'), ['PyTorch', 'SQL']);
});

test('parseList falls back to comma split on malformed JSON strings', () => {
  assert.deepEqual(parseList('[Python, SQL]'), ['[Python', 'SQL]']);
});

test('parseList comma fallback currently drops single-letter skills', () => {
  // Documents current `s.length > 1` behavior in frontend/lib/analysis.js.
  assert.deepEqual(parseList('Python, R, C, SQL'), ['Python', 'SQL']);
});

test('parseList returns empty array for falsy and non-string/non-array inputs', () => {
  assert.deepEqual(parseList(null), []);
  assert.deepEqual(parseList(undefined), []);
  assert.deepEqual(parseList(''), []);
  assert.deepEqual(parseList(42), []);
});

test('buildMarkdownSummary includes score, salary, counts, and roadmap', () => {
  const md = buildMarkdownSummary(
    {
      overall_match_percentage: 82,
      selection_probability: 'High',
      experience_match: 'Strong',
      education_match: 'Aligned',
      salary_competitiveness: 'Above median',
    },
    {
      matched: ['Python', 'FastAPI'],
      missing: ['Docker'],
      extra: ['SQL'],
      recs: ['Add Docker projects'],
    }
  );

  assert.match(md, /# Resume Match Analysis — 82%/);
  assert.match(md, /- Selection Odds: High/);
  assert.match(md, /- Compensation: Above median/);
  assert.match(md, /## Matched Skills \(2\)/);
  assert.match(md, /## Missing Gaps \(1\)/);
  assert.match(md, /## Bonus Skills \(1\)/);
  assert.match(md, /1\. Add Docker projects/);
});

test('buildMarkdownSummary omits empty salary and shows _None_ placeholders', () => {
  const md = buildMarkdownSummary({}, {});
  assert.match(md, /# Resume Match Analysis — 0%/);
  assert.doesNotMatch(md, /Compensation:/);
  assert.equal((md.match(/_None_/g) || []).length, 4);
});

test('saveDraft and loadDraft round-trip under cm_draft_inputs_v1', () => {
  const store = new Map();
  const storage = {
    setItem: (k, v) => store.set(k, v),
    getItem: (k) => (store.has(k) ? store.get(k) : null),
  };

  withMockWindow(storage, () => {
    const draft = {
      job_description: 'ML Engineer',
      resume_text: 'Python, PyTorch',
      temperature: 0.4,
    };
    saveDraft(draft);
    assert.deepEqual(loadDraft(), draft);
    assert.ok(store.has('cm_draft_inputs_v1'));
  });
});

test('loadDraft returns null on malformed JSON', () => {
  const storage = {
    getItem: () => '{invalid-json',
    setItem: () => {},
  };
  withMockWindow(storage, () => {
    assert.equal(loadDraft(), null);
  });
});

test('saveDraft swallows storage quota errors', () => {
  const storage = {
    getItem: () => null,
    setItem: () => {
      throw new Error('QuotaExceededError');
    },
  };
  withMockWindow(storage, () => {
    assert.doesNotThrow(() => saveDraft({ job_description: 'Test' }));
  });
});

test('saveDraft and loadDraft are safe during SSR (no window)', () => {
  assert.equal(typeof globalThis.window, 'undefined');
  assert.doesNotThrow(() => saveDraft({ job_description: 'SSR' }));
  assert.equal(loadDraft(), null);
});

test('API_URL uses localhost in dev and production URL when NODE_ENV=production', async () => {
  const prevUrl = process.env.NEXT_PUBLIC_API_URL;
  const prevEnv = process.env.NODE_ENV;
  delete process.env.NEXT_PUBLIC_API_URL;

  try {
    process.env.NODE_ENV = 'development';
    const devMod = await import(`../lib/api.js?dev=${Date.now()}`);
    assert.equal(devMod.API_URL, 'http://localhost:8001');

    process.env.NODE_ENV = 'production';
    const prodMod = await import(`../lib/api.js?prod=${Date.now()}`);
    assert.equal(
      prodMod.API_URL,
      'https://career-mentor-api-jatin.azurewebsites.net'
    );

    process.env.NEXT_PUBLIC_API_URL = 'https://custom-api.example.com';
    const customMod = await import(`../lib/api.js?custom=${Date.now()}`);
    assert.equal(customMod.API_URL, 'https://custom-api.example.com');
  } finally {
    if (prevUrl === undefined) delete process.env.NEXT_PUBLIC_API_URL;
    else process.env.NEXT_PUBLIC_API_URL = prevUrl;
    if (prevEnv === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = prevEnv;
  }
});
