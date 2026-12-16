/**
 * Shared input limits and validation for Python Prep's AI-backed actions.
 *
 * These guards keep accidental or direct server-action calls from sending
 * empty, oversized, or out-of-range values to the model provider.
 */
export const MAX_AI_CODE_LENGTH = 12_000;
export const MAX_LESSON_TITLE_LENGTH = 160;

/**
 * Return a safe, user-facing validation message, or null when code is valid.
 * @param {unknown} code
 * @returns {string | null}
 */
export function getCodeInputError(code) {
  if (typeof code !== "string") {
    return "Code must be provided as text.";
  }

  if (code.trim().length === 0) {
    return "Enter some Python code before continuing.";
  }

  if (code.length > MAX_AI_CODE_LENGTH) {
    return `Code is too long. Keep it under ${MAX_AI_CODE_LENGTH.toLocaleString()} characters.`;
  }

  return null;
}

/**
 * Return a safe, user-facing validation message, or null when quiz feedback
 * input is valid.
 * @param {unknown} input
 * @returns {string | null}
 */
export function getLessonFeedbackInputError(input) {
  if (input === null || typeof input !== "object") {
    return "The quiz feedback request is invalid.";
  }

  const candidate = /** @type {{quizPerformance?: unknown, currentPacing?: unknown, lessonTitle?: unknown}} */ (input);

  if (
    typeof candidate.quizPerformance !== "number" ||
    !Number.isFinite(candidate.quizPerformance) ||
    candidate.quizPerformance < 0 ||
    candidate.quizPerformance > 100
  ) {
    return "Quiz performance must be a number between 0 and 100.";
  }

  if (!["slow", "medium", "fast"].includes(String(candidate.currentPacing))) {
    return "The selected lesson pace is invalid.";
  }

  if (typeof candidate.lessonTitle !== "string" || candidate.lessonTitle.trim().length === 0) {
    return "A lesson title is required for personalized feedback.";
  }

  if (candidate.lessonTitle.length > MAX_LESSON_TITLE_LENGTH) {
    return `Lesson titles must be ${MAX_LESSON_TITLE_LENGTH} characters or fewer.`;
  }

  return null;
}
