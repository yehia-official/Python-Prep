import assert from "node:assert/strict";
import test from "node:test";

import {
  getCodeInputError,
  getLessonFeedbackInputError,
  MAX_AI_CODE_LENGTH,
  MAX_LESSON_TITLE_LENGTH,
} from "../src/lib/ai-input-validation.mjs";

test("accepts useful Python code and the exact configured size limit", () => {
  assert.equal(getCodeInputError("print('hello')"), null);
  assert.equal(getCodeInputError("x".repeat(MAX_AI_CODE_LENGTH)), null);
});

test("rejects missing, non-text, and whitespace-only code", () => {
  assert.match(getCodeInputError(undefined), /text/i);
  assert.match(getCodeInputError("   \n\t"), /enter some python code/i);
});

test("rejects code above the model-input limit", () => {
  const error = getCodeInputError("x".repeat(MAX_AI_CODE_LENGTH + 1));
  assert.ok(error.replaceAll(",", "").includes(String(MAX_AI_CODE_LENGTH)));
});

test("accepts quiz feedback at both score boundaries", () => {
  for (const quizPerformance of [0, 100]) {
    assert.equal(
      getLessonFeedbackInputError({
        quizPerformance,
        currentPacing: "medium",
        lessonTitle: "Variables",
      }),
      null,
    );
  }
});

test("rejects invalid, non-finite, or out-of-range quiz scores", () => {
  for (const quizPerformance of [-1, 100.01, Number.NaN, Number.POSITIVE_INFINITY, "90"]) {
    assert.match(
      getLessonFeedbackInputError({
        quizPerformance,
        currentPacing: "medium",
        lessonTitle: "Variables",
      }),
      /between 0 and 100/i,
    );
  }
});

test("rejects unsupported pacing values and empty lesson titles", () => {
  assert.match(
    getLessonFeedbackInputError({
      quizPerformance: 80,
      currentPacing: "turbo",
      lessonTitle: "Variables",
    }),
    /pace is invalid/i,
  );
  assert.match(
    getLessonFeedbackInputError({
      quizPerformance: 80,
      currentPacing: "medium",
      lessonTitle: "   ",
    }),
    /title is required/i,
  );
});

test("enforces the lesson-title length limit", () => {
  assert.equal(
    getLessonFeedbackInputError({
      quizPerformance: 80,
      currentPacing: "medium",
      lessonTitle: "x".repeat(MAX_LESSON_TITLE_LENGTH),
    }),
    null,
  );
  assert.match(
    getLessonFeedbackInputError({
      quizPerformance: 80,
      currentPacing: "medium",
      lessonTitle: "x".repeat(MAX_LESSON_TITLE_LENGTH + 1),
    }),
    /160 characters/i,
  );
});
