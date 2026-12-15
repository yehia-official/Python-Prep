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

export const getCurriculum = (locale: Locale = 'en'): Curriculum => {
  const source =
    locale === 'ar' ? arabicDictionary.curriculum : englishDictionary.curriculum;

  return source as unknown as Curriculum;
};

export const getFlatCurriculum = (locale: Locale = 'en'): Lesson[] => {
  const curriculum = getCurriculum(locale);

  return [
    ...curriculum.beginner,
    ...curriculum.intermediate,
    ...curriculum.advanced,
  ];
};
