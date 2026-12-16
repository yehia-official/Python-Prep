
import { Suspense } from 'react';
import { getFlatCurriculum, getCurriculum } from '@/lib/curriculum';
import { LessonView } from '@/components/learn/lesson-view';
import { notFound, redirect } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';
import { isLocale } from '@/i18n.config';
import type { Locale } from '@/i18n.config';
import { getDictionary } from '@/lib/dictionaries';

async function LearnPageContent({ lessonId, lang }: { lessonId?: string, lang: Locale }) {
  const flatCurriculum = getFlatCurriculum(lang);
  const defaultLessonId = flatCurriculum[0]?.id;

  if (!defaultLessonId) {
    // Handle case where curriculum is empty
    return <div>No lessons available.</div>;
  }
  
  const currentLessonId = lessonId || defaultLessonId;
  const lesson = flatCurriculum.find(l => l.id === currentLessonId);

  if (!lesson) {
    redirect(`/${lang}/learn?lesson=${defaultLessonId}`);
  }
  const dict = await getDictionary(lang);
  const fullCurriculum = getCurriculum(lang);

  return <LessonView lesson={lesson} lessonDictionary={dict.lesson} curriculum={fullCurriculum} />;
}

export default async function LearnPage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const [{ lang: routeLang }, resolvedSearchParams] = await Promise.all([
    params,
    searchParams ?? Promise.resolve(undefined),
  ]);
  if (!isLocale(routeLang)) notFound();
  const lang = routeLang;
  const lessonParam = resolvedSearchParams?.lesson;
  const lessonId = Array.isArray(lessonParam) ? lessonParam[0] : lessonParam;

  return (
    <Suspense fallback={<LessonSkeleton />}>
      <LearnPageContent lessonId={lessonId} lang={lang} />
    </Suspense>
  );
}

function LessonSkeleton() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-6 w-1/2" />
      </div>
      <div className="space-y-4">
        <Skeleton className="h-6 w-full" />
        <Skeleton className="h-6 w-5/6" />
        <Skeleton className="h-6 w-full" />
      </div>
      <Skeleton className="h-48 w-full" />
    </div>
  )
}
