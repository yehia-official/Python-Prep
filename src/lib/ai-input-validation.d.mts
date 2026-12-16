export const MAX_AI_CODE_LENGTH: number;
export const MAX_LESSON_TITLE_LENGTH: number;

export function getCodeInputError(code: unknown): string | null;
export function getLessonFeedbackInputError(input: unknown): string | null;
