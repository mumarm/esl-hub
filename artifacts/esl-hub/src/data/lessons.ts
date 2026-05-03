import data from "./lessons.json";

export interface LessonExercise {
  type: "mcq";
  question: string;
  options: string[];
  answer: number;
}

export interface VisualToken {
  word: string;
  pos: string;
  color: string;
}

export interface LessonData {
  id: string;
  slug: string;
  title: string;
  module: string;
  moduleSlug: string;
  level: string;
  objectives: string[];
  formula?: string;
  content_sections: { heading: string; body: string }[];
  visual_sentence?: { sentence: string; tokens: VisualToken[] };
  exercises: LessonExercise[];
  related_resources: string[];
}

export interface ModuleData {
  id: string;
  n: string;
  slug: string;
  title: string;
  desc: string;
  color: string;
  lessons: LessonData[];
}

export const MODULES: ModuleData[] = (data as { modules: ModuleData[] }).modules;

export const getLesson = (moduleSlug: string, lessonSlug: string): LessonData | undefined => {
  const mod = MODULES.find((m) => m.slug === moduleSlug);
  return mod?.lessons.find((l) => l.slug === lessonSlug);
};

export const ALL_LESSONS: LessonData[] = MODULES.flatMap((m) => m.lessons);
