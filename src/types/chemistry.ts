export type GradeLevel = 6 | 7 | 8 | 9;

export type LabId =
  | 'states-of-matter'
  | 'build-atom'
  | 'solution-concentration'
  | 'balance-equation'
  | 'ph-scale'
  | 'metal-reactivity';

export interface LessonSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  equations?: string[];
  highlight?: {
    title: string;
    content: string;
  };
}

export interface Lesson {
  id: string;
  grade: GradeLevel;
  chapter: string;
  lessonNumber: string;
  title: string;
  summary: string;
  durationMin: number;
  labId?: LabId;
  sections: LessonSection[];
  keyTakeaways: string[];
}

export interface QuizQuestion {
  id: string;
  grade: GradeLevel;
  lessonId: string;
  type: 'mcq' | 'true-false';
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ElementData {
  z: number;
  symbol: string;
  name: string;
  pronunciation: string;
  atomicMass: number;
  category: 'metal' | 'nonmetal' | 'noble' | 'metalloid';
  period: number;
  group: string;
  valences: string[];
  commonRole: string;
}

export interface SimulationMeta {
  id: LabId;
  grade: GradeLevel;
  lessonRef: string;
  lessonId: string;
  title: string;
  shortDesc: string;
  objective: string;
  tips: string[];
  accentColor: string;
}

export interface UserProgress {
  completedLessons: string[];
  visitedLabs: LabId[];
  quizBestScores: Record<string, { score: number; total: number }>;
}

export type AppRoute =
  | { page: 'home' }
  | { page: 'lessons'; grade?: GradeLevel; lessonId?: string }
  | { page: 'labs'; labId?: LabId }
  | { page: 'exercises'; grade?: GradeLevel; lessonId?: string }
  | { page: 'periodic-table' };
