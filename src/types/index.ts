export type AppTab =
  | 'inicio'
  | 'aprender'
  | 'praticar'
  | 'simulados'
  | 'desafio'
  | 'biblioteca'
  | 'perfil'
  | 'admin';

export type VerificationStatus = 'demo' | 'verified';

export type DifficultyLevel = 'basico' | 'intermedio' | 'avancado';

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  iconName:
    | 'Landmark'
    | 'MapPin'
    | 'Scale'
    | 'TrendingUp'
    | 'Music'
    | 'Building2'
    | 'BookOpen'
    | 'Globe';
  accentColor: 'navy' | 'emerald';
  order: number;
}

export interface Question {
  id: string;
  categoryId: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  difficulty: DifficultyLevel;
  source: string;
  verifiedAt: string; // YYYY-MM-DD
  verificationStatus: VerificationStatus;
  createdAt: string;
  updatedAt: string;
}

export interface StudySection {
  id: string;
  heading: string;
  content: string;
  keyPoints: string[];
}

export interface StudyModule {
  id: string;
  categoryId: string;
  title: string;
  summary: string;
  estimatedMinutes: number;
  sections: StudySection[];
  examTip: string;
  source: string;
  verifiedAt: string;
  verificationStatus: VerificationStatus;
}

export interface EbookChapter {
  id: string;
  title: string;
  content: string[];
}

export interface EbookItem {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  categoryId: string;
  pagesCount: number;
  format: 'Leitura Offline' | 'PDF Preparado' | 'EPUB Preparado';
  coverImage?: string;
  externalUrl?: string;
  description: string;
  source: string;
  verifiedAt: string;
  verificationStatus: VerificationStatus;
  chapters: EbookChapter[];
}

export interface SimulationAnswerRecord {
  questionId: string;
  selectedIndex: number | null;
  isCorrect: boolean;
}

export interface SimulationAttempt {
  id: string;
  modeTitle: string;
  categoryId: string | 'todas';
  totalQuestions: number;
  correctAnswers: number;
  scorePercent: number;
  durationSeconds: number;
  timeLimitSeconds: number;
  completedAt: string;
  answers: SimulationAnswerRecord[];
}

export interface DailyChallengeRecord {
  date: string; // YYYY-MM-DD
  questionIds: string[];
  correctCount: number;
  totalQuestions: number;
  pointsEarned: number;
  completedAt: string;
}

export interface UserProfile {
  name: string;
  targetExam: string;
  province: string;
}

export interface UserPreferences {
  darkMode: boolean;
  timerSound: boolean;
  showDemoNotice: boolean;
  readerFontSize: 'sm' | 'md' | 'lg';
}

export interface UserProgress {
  answeredQuestions: Record<
    string,
    {
      lastCorrect: boolean;
      attempts: number;
      correctCount: number;
      lastAnsweredAt: string;
    }
  >;
  completedModuleIds: string[];
  readEbookIds: string[];
  simulationHistory: SimulationAttempt[];
  dailyChallenges: Record<string, DailyChallengeRecord>;
  totalPoints: number;
  currentStreakDays: number;
  bestStreakDays: number;
  lastActiveDate: string | null;
}

export interface UserState {
  profile: UserProfile;
  preferences: UserPreferences;
  progress: UserProgress;
}

export interface AchievementDefinition {
  id: string;
  title: string;
  description: string;
  pointsTarget?: number;
  icon: 'Award' | 'Target' | 'Flame' | 'BookCheck' | 'Trophy' | 'Clock' | 'Compass' | 'ShieldCheck';
  checkUnlocked: (progress: UserProgress) => boolean;
}

export interface DatabasePayload {
  version: number;
  categories: Category[];
  questions: Question[];
  studyModules: StudyModule[];
  ebooks: EbookItem[];
  adminPin: string;
}

export interface IDataService {
  getStorageProviderName(): string;
  getCategories(): Category[];
  saveCategory(category: Category): Category[];
  deleteCategory(categoryId: string): { categories: Category[]; error?: string };

  getQuestions(): Question[];
  saveQuestion(question: Question): Question[];
  deleteQuestion(questionId: string): Question[];

  getStudyModules(): StudyModule[];
  saveStudyModule(module: StudyModule): StudyModule[];

  getEbooks(): EbookItem[];
  saveEbook(ebook: EbookItem): EbookItem[];
  deleteEbook(ebookId: string): EbookItem[];

  getUserState(): UserState;
  saveUserState(userState: UserState): UserState;
  resetUserProgress(): UserState;

  verifyAdminPin(pin: string): boolean;
  updateAdminPin(currentPin: string, newPin: string): boolean;

  exportAllData(): string;
  importAllData(jsonString: string): { success: boolean; message: string };
  restoreSeedContent(): void;
}
