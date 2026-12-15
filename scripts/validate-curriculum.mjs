#!/usr/bin/env node

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const readJson = async (path) =>
  JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'));

const [english, arabic] = await Promise.all([
  readJson('../src/locales/en.json'),
  readJson('../src/locales/ar.json'),
]);

const REQUIRED_LEVELS = ['beginner', 'intermediate', 'advanced'];
const LESSONS_PER_LEVEL = 15;
const EXPECTED_TOTAL = 45;
const VALID_PACING = new Set(['slow', 'medium', 'fast']);

function validateLessons(locale, lessons) {
  assert.equal(
    lessons.length,
    EXPECTED_TOTAL,
    `${locale}: expected ${EXPECTED_TOTAL} lessons, received ${lessons.length}`,
  );

  const ids = new Set();

  for (const [index, lesson] of lessons.entries()) {
    const label = `${locale} lesson ${index + 1}`;

    assert.ok(lesson && typeof lesson === 'object', `${label}: expected an object`);
    assert.equal(typeof lesson.id, 'string', `${label}: missing string id`);
    assert.ok(lesson.id.length > 0, `${label}: id cannot be empty`);
    assert.ok(!ids.has(lesson.id), `${locale}: duplicate lesson id "${lesson.id}"`);
    ids.add(lesson.id);

    assert.equal(typeof lesson.title, 'string', `${label}: missing title`);
    assert.ok(lesson.title.trim().length > 0, `${label}: title cannot be empty`);
    assert.equal(typeof lesson.description, 'string', `${label}: missing description`);
    assert.ok(Array.isArray(lesson.content), `${label}: content must be an array`);
    assert.ok(lesson.content.length > 0, `${label}: content cannot be empty`);
    assert.equal(typeof lesson.codeExample, 'string', `${label}: missing code example`);
    assert.ok(Array.isArray(lesson.quiz), `${label}: quiz must be an array`);
    assert.ok(lesson.quiz.length > 0, `${label}: quiz cannot be empty`);
    assert.ok(
      VALID_PACING.has(lesson.pacing),
      `${label}: invalid pacing "${lesson.pacing}"`,
    );
  }
}

function validateLevelCounts(locale, levels) {
  assert.deepEqual(
    levels.map((level) => level.length),
    [LESSONS_PER_LEVEL, LESSONS_PER_LEVEL, LESSONS_PER_LEVEL],
    `${locale}: expected 15 lessons in each of 3 levels`,
  );
}

const englishLevels = REQUIRED_LEVELS.map((level) => {
  const lessons = english.curriculum?.[level];
  assert.ok(Array.isArray(lessons), `English curriculum is missing the "${level}" level`);
  return lessons;
});

validateLevelCounts('English', englishLevels);
validateLessons('English', englishLevels.flat());

// The Arabic source is currently authored as 30 beginner + 15 intermediate
// lessons. The app normalizes these to 15 beginner, 15 intermediate, and
// 15 advanced lessons so both locales use the same navigation structure.
const arabicBeginner = arabic.curriculum?.beginner;
const arabicIntermediate = arabic.curriculum?.intermediate;

assert.ok(Array.isArray(arabicBeginner), 'Arabic curriculum is missing beginner lessons');
assert.ok(Array.isArray(arabicIntermediate), 'Arabic curriculum is missing intermediate lessons');
assert.equal(arabicBeginner.length, 30, 'Arabic beginner source should contain the first 30 lessons');
assert.equal(arabicIntermediate.length, 15, 'Arabic intermediate source should contain the final 15 lessons');
assert.ok(
  !Object.hasOwn(arabic.curriculum, 'advanced'),
  'Update the validator if the Arabic source adds an explicit advanced level',
);

const arabicLevels = [
  arabicBeginner.slice(0, LESSONS_PER_LEVEL),
  arabicBeginner.slice(LESSONS_PER_LEVEL, LESSONS_PER_LEVEL * 2),
  arabicIntermediate,
];

validateLevelCounts('Arabic', arabicLevels);
validateLessons('Arabic', arabicLevels.flat());

console.log(
  `Curriculum validation passed: ${EXPECTED_TOTAL} English lessons and ${EXPECTED_TOTAL} Arabic lessons across 3 levels.`,
);
