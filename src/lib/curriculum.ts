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

const LESSONS_PER_LEVEL = 10;

function groupLessonsByLevel(lessons: Lesson[]): Curriculum {
  return {
    beginner: lessons.slice(0, LESSONS_PER_LEVEL),
    intermediate: lessons.slice(
      LESSONS_PER_LEVEL,
      LESSONS_PER_LEVEL * 2,
    ),
    advanced: lessons.slice(LESSONS_PER_LEVEL * 2),
  };
}

// The locale files store lessons as one ordered list. Keep the existing
// three-level UI by grouping the first, second, and final ten lessons.
const curriculums: Record<Locale, Curriculum> = {
  en: groupLessonsByLevel(englishDictionary.curriculum as Lesson[]),
  ar: groupLessonsByLevel(arabicDictionary.curriculum as Lesson[]),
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
