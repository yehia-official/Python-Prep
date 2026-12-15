import englishDictionary from '@/locales/en.json';
import arabicDictionary from '@/locales/ar.json';
import type { Locale } from '@/i18n.config';

export type Question = {
  question: string;
  options: string[];
  correctAnswer: string;
};

export type Lesson = {
  id: string;
  title: string;
  description: string;
  content: string[];
  codeExample: string;
  quiz: Question[];
  pacing: 'slow' | 'medium' | 'fast';
};

export type Curriculum = {
  beginner: Lesson[];
  intermediate: Lesson[];
  advanced: Lesson[];
};

const englishCurriculum = englishDictionary.curriculum as unknown as Curriculum;

// The Arabic source currently stores lessons 1–30 in "beginner" and
// lessons 31–45 in "intermediate". Normalize it to the same 15/15/15
// structure used by the English curriculum so both locales share one UI.
const arabicBeginnerLessons =
  arabicDictionary.curriculum.beginner as unknown as Lesson[];
const arabicIntermediateLessons =
  arabicDictionary.curriculum.intermediate as unknown as Lesson[];

const arabicCurriculum: Curriculum = {
  beginner: arabicBeginnerLessons.slice(0, 15),
  intermediate: arabicBeginnerLessons.slice(15, 30),
  advanced: arabicIntermediateLessons,
};

const curriculums: Record<Locale, Curriculum> = {
  en: englishCurriculum,
  ar: arabicCurriculum,
};

export const getCurriculum = (locale: Locale = 'en'): Curriculum => {
  return curriculums[locale];
};

export const getFlatCurriculum = (locale: Locale = 'en'): Lesson[] => {
  const curriculum = getCurriculum(locale);

  return [
    ...curriculum.beginner,
    ...curriculum.intermediate,
    ...curriculum.advanced,
  ];
};
