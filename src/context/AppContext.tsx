import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { dataService } from '../services/dataService';
import {
  AppTab,
  Category,
  DailyChallengeRecord,
  EbookItem,
  Question,
  SimulationAttempt,
  StudyModule,
  UserPreferences,
  UserProfile,
  UserState,
} from '../types';

interface AppContextValue {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  selectedCategoryId: string | 'todas';
  setSelectedCategoryId: (id: string | 'todas') => void;
  navigateToStudyCategory: (categoryId: string) => void;
  navigateToPracticeCategory: (categoryId: string | 'todas') => void;

  categories: Category[];
  questions: Question[];
  studyModules: StudyModule[];
  ebooks: EbookItem[];
  userState: UserState;

  recordQuestionAnswer: (questionId: string, isCorrect: boolean, points?: number) => void;
  toggleModuleCompleted: (moduleId: string) => void;
  markEbookRead: (ebookId: string) => void;
  recordSimulationAttempt: (attempt: SimulationAttempt) => void;
  recordDailyChallenge: (record: DailyChallengeRecord) => void;
  updateProfile: (profile: UserProfile) => void;
  updatePreferences: (partial: Partial<UserPreferences>) => void;
  resetProgress: () => void;

  saveCategory: (category: Category) => void;
  deleteCategory: (categoryId: string) => { success: boolean; error?: string };
  saveQuestion: (question: Question) => void;
  deleteQuestion: (questionId: string) => void;
  saveStudyModule: (module: StudyModule) => void;
  saveEbook: (ebook: EbookItem) => void;
  deleteEbook: (ebookId: string) => void;
  restoreSeedContent: () => void;
  importDatabaseJson: (json: string) => { success: boolean; message: string };
  exportDatabaseJson: () => string;
}

const AppContext = createContext<AppContextValue | null>(null);

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getYesterdayIsoDate(): string {
  const now = new Date();
  now.setDate(now.getDate() - 1);
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function computeUpdatedStreak(lastActiveDate: string | null, currentStreak: number, bestStreak: number) {
  const today = getTodayIsoDate();
  const yesterday = getYesterdayIsoDate();
  if (lastActiveDate === today) {
    return {
      lastActiveDate: today,
      currentStreakDays: Math.max(1, currentStreak),
      bestStreakDays: Math.max(bestStreak, currentStreak, 1),
    };
  }
  const nextStreak = lastActiveDate === yesterday ? currentStreak + 1 : 1;
  return {
    lastActiveDate: today,
    currentStreakDays: nextStreak,
    bestStreakDays: Math.max(bestStreak, nextStreak),
  };
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<AppTab>('inicio');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | 'todas'>('todas');

  const [categories, setCategories] = useState<Category[]>(() => dataService.getCategories());
  const [questions, setQuestions] = useState<Question[]>(() => dataService.getQuestions());
  const [studyModules, setStudyModules] = useState<StudyModule[]>(() =>
    dataService.getStudyModules()
  );
  const [ebooks, setEbooks] = useState<EbookItem[]>(() => dataService.getEbooks());
  const [userState, setUserState] = useState<UserState>(() => dataService.getUserState());

  useEffect(() => {
    const root = document.documentElement;
    if (userState.preferences.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [userState.preferences.darkMode]);

  const navigateToStudyCategory = useCallback((categoryId: string) => {
    setSelectedCategoryId(categoryId);
    setActiveTab('aprender');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToPracticeCategory = useCallback((categoryId: string | 'todas') => {
    setSelectedCategoryId(categoryId);
    setActiveTab('praticar');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const recordQuestionAnswer = useCallback(
    (questionId: string, isCorrect: boolean, points = 10) => {
      setUserState((prev) => {
        const existing = prev.progress.answeredQuestions[questionId];
        const firstTimeCorrect = isCorrect && (!existing || existing.correctCount === 0);
        const streak = computeUpdatedStreak(
          prev.progress.lastActiveDate,
          prev.progress.currentStreakDays,
          prev.progress.bestStreakDays
        );

        const next: UserState = {
          ...prev,
          progress: {
            ...prev.progress,
            ...streak,
            totalPoints: prev.progress.totalPoints + (firstTimeCorrect ? points : isCorrect ? 2 : 0),
            answeredQuestions: {
              ...prev.progress.answeredQuestions,
              [questionId]: {
                lastCorrect: isCorrect,
                attempts: (existing?.attempts ?? 0) + 1,
                correctCount: (existing?.correctCount ?? 0) + (isCorrect ? 1 : 0),
                lastAnsweredAt: new Date().toISOString(),
              },
            },
          },
        };
        return dataService.saveUserState(next);
      });
    },
    []
  );

  const toggleModuleCompleted = useCallback((moduleId: string) => {
    setUserState((prev) => {
      const exists = prev.progress.completedModuleIds.includes(moduleId);
      const completedModuleIds = exists
        ? prev.progress.completedModuleIds.filter((id) => id !== moduleId)
        : [...prev.progress.completedModuleIds, moduleId];
      const streak = computeUpdatedStreak(
        prev.progress.lastActiveDate,
        prev.progress.currentStreakDays,
        prev.progress.bestStreakDays
      );
      const next: UserState = {
        ...prev,
        progress: {
          ...prev.progress,
          ...streak,
          completedModuleIds,
          totalPoints: prev.progress.totalPoints + (exists ? 0 : 15),
        },
      };
      return dataService.saveUserState(next);
    });
  }, []);

  const markEbookRead = useCallback((ebookId: string) => {
    setUserState((prev) => {
      if (prev.progress.readEbookIds.includes(ebookId)) return prev;
      const streak = computeUpdatedStreak(
        prev.progress.lastActiveDate,
        prev.progress.currentStreakDays,
        prev.progress.bestStreakDays
      );
      const next: UserState = {
        ...prev,
        progress: {
          ...prev.progress,
          ...streak,
          readEbookIds: [...prev.progress.readEbookIds, ebookId],
          totalPoints: prev.progress.totalPoints + 20,
        },
      };
      return dataService.saveUserState(next);
    });
  }, []);

  const recordSimulationAttempt = useCallback((attempt: SimulationAttempt) => {
    setUserState((prev) => {
      const streak = computeUpdatedStreak(
        prev.progress.lastActiveDate,
        prev.progress.currentStreakDays,
        prev.progress.bestStreakDays
      );
      const earned = attempt.correctAnswers * 10 + (attempt.scorePercent >= 70 ? 25 : 0);

      const updatedAnswered = { ...prev.progress.answeredQuestions };
      for (const ans of attempt.answers) {
        const ex = updatedAnswered[ans.questionId];
        updatedAnswered[ans.questionId] = {
          lastCorrect: ans.isCorrect,
          attempts: (ex?.attempts ?? 0) + 1,
          correctCount: (ex?.correctCount ?? 0) + (ans.isCorrect ? 1 : 0),
          lastAnsweredAt: attempt.completedAt,
        };
      }

      const next: UserState = {
        ...prev,
        progress: {
          ...prev.progress,
          ...streak,
          answeredQuestions: updatedAnswered,
          simulationHistory: [attempt, ...prev.progress.simulationHistory].slice(0, 30),
          totalPoints: prev.progress.totalPoints + earned,
        },
      };
      return dataService.saveUserState(next);
    });
  }, []);

  const recordDailyChallenge = useCallback((record: DailyChallengeRecord) => {
    setUserState((prev) => {
      const streak = computeUpdatedStreak(
        prev.progress.lastActiveDate,
        prev.progress.currentStreakDays,
        prev.progress.bestStreakDays
      );
      const next: UserState = {
        ...prev,
        progress: {
          ...prev.progress,
          ...streak,
          dailyChallenges: {
            ...prev.progress.dailyChallenges,
            [record.date]: record,
          },
          totalPoints: prev.progress.totalPoints + record.pointsEarned,
        },
      };
      return dataService.saveUserState(next);
    });
  }, []);

  const updateProfile = useCallback((profile: UserProfile) => {
    setUserState((prev) => {
      const next = { ...prev, profile };
      return dataService.saveUserState(next);
    });
  }, []);

  const updatePreferences = useCallback((partial: Partial<UserPreferences>) => {
    setUserState((prev) => {
      const next = {
        ...prev,
        preferences: { ...prev.preferences, ...partial },
      };
      return dataService.saveUserState(next);
    });
  }, []);

  const resetProgress = useCallback(() => {
    const reset = dataService.resetUserProgress();
    setUserState(reset);
  }, []);

  const saveCategory = useCallback((category: Category) => {
    setCategories(dataService.saveCategory(category));
  }, []);

  const deleteCategory = useCallback((categoryId: string) => {
    const result = dataService.deleteCategory(categoryId);
    setCategories(result.categories);
    return { success: !result.error, error: result.error };
  }, []);

  const saveQuestion = useCallback((question: Question) => {
    setQuestions(dataService.saveQuestion(question));
  }, []);

  const deleteQuestion = useCallback((questionId: string) => {
    setQuestions(dataService.deleteQuestion(questionId));
  }, []);

  const saveStudyModule = useCallback((module: StudyModule) => {
    setStudyModules(dataService.saveStudyModule(module));
  }, []);

  const saveEbook = useCallback((ebook: EbookItem) => {
    setEbooks(dataService.saveEbook(ebook));
  }, []);

  const deleteEbook = useCallback((ebookId: string) => {
    setEbooks(dataService.deleteEbook(ebookId));
  }, []);

  const restoreSeedContent = useCallback(() => {
    dataService.restoreSeedContent();
    setCategories(dataService.getCategories());
    setQuestions(dataService.getQuestions());
    setStudyModules(dataService.getStudyModules());
    setEbooks(dataService.getEbooks());
  }, []);

  const importDatabaseJson = useCallback((json: string) => {
    const res = dataService.importAllData(json);
    if (res.success) {
      setCategories(dataService.getCategories());
      setQuestions(dataService.getQuestions());
      setStudyModules(dataService.getStudyModules());
      setEbooks(dataService.getEbooks());
      setUserState(dataService.getUserState());
    }
    return res;
  }, []);

  const exportDatabaseJson = useCallback(() => dataService.exportAllData(), []);

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        selectedCategoryId,
        setSelectedCategoryId,
        navigateToStudyCategory,
        navigateToPracticeCategory,
        categories,
        questions,
        studyModules,
        ebooks,
        userState,
        recordQuestionAnswer,
        toggleModuleCompleted,
        markEbookRead,
        recordSimulationAttempt,
        recordDailyChallenge,
        updateProfile,
        updatePreferences,
        resetProgress,
        saveCategory,
        deleteCategory,
        saveQuestion,
        deleteQuestion,
        saveStudyModule,
        saveEbook,
        deleteEbook,
        restoreSeedContent,
        importDatabaseJson,
        exportDatabaseJson,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp deve ser utilizado dentro de AppProvider');
  return ctx;
}
