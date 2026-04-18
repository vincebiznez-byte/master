export type PlanTier = "free" | "pro" | "team";

export interface LearningModule {
  id: string;
  title: string;
  slug: string;
  description: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  locked: boolean;
  progress: number;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  objectives: string[];
  apScenario: string;
  steps: string[];
  expectedOutput: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  choices: string[];
  answerIndex: number;
}
