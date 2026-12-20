import { DEFAULT_USER_STATE, INITIAL_DB_PAYLOAD } from '../data/seedData';
import {
  Category,
  DatabasePayload,
  EbookItem,
  IDataService,
  Question,
  StudyModule,
  UserState,
} from '../types';

const DB_STORAGE_KEY = 'cultura_geral_angola_db_v1';
const USER_STORAGE_KEY = 'cultura_geral_angola_user_v1';

function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return fallback;
    }
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteStorage<T>(key: string, value: T): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

/**
 * Implementação persistente em localStorage.
 * Arquitetura baseada na interface IDataService para permitir substituição direta
 * por um adaptador Firebase (Firestore) sem alterar os componentes de interface.
 */
class LocalStorageDataService implements IDataService {
  private loadDb(): DatabasePayload {
    const stored = safeReadStorage<Partial<DatabasePayload> | null>(DB_STORAGE_KEY, null);
    if (!stored || !Array.isArray(stored.categories) || !Array.isArray(stored.questions)) {
      safeWriteStorage(DB_STORAGE_KEY, INITIAL_DB_PAYLOAD);
      return INITIAL_DB_PAYLOAD;
    }
    return {
      version: stored.version ?? INITIAL_DB_PAYLOAD.version,
      categories: stored.categories,
      questions: stored.questions,
      studyModules: stored.studyModules ?? INITIAL_DB_PAYLOAD.studyModules,
      ebooks: stored.ebooks ?? INITIAL_DB_PAYLOAD.ebooks,
      adminPin: stored.adminPin ?? INITIAL_DB_PAYLOAD.adminPin,
    };
  }

  private saveDb(db: DatabasePayload): void {
    safeWriteStorage(DB_STORAGE_KEY, db);
  }

  getStorageProviderName(): string {
    return 'Armazenamento Local (Preparado para Firebase)';
  }

  getCategories(): Category[] {
    return [...this.loadDb().categories].sort((a, b) => a.order - b.order);
  }

  saveCategory(category: Category): Category[] {
    const db = this.loadDb();
    const exists = db.categories.some((c) => c.id === category.id);
    const updated = exists
      ? db.categories.map((c) => (c.id === category.id ? category : c))
      : [...db.categories, category];
    this.saveDb({ ...db, categories: updated });
    return this.getCategories();
  }

  deleteCategory(categoryId: string): { categories: Category[]; error?: string } {
    const db = this.loadDb();
    const hasQuestions = db.questions.some((q) => q.categoryId === categoryId);
    if (hasQuestions) {
      return {
        categories: this.getCategories(),
        error:
          'Existem perguntas associadas a esta categoria. Reatribua ou remova as perguntas primeiro.',
      };
    }
    const updated = db.categories.filter((c) => c.id !== categoryId);
    this.saveDb({ ...db, categories: updated });
    return { categories: this.getCategories() };
  }

  getQuestions(): Question[] {
    return this.loadDb().questions;
  }

  saveQuestion(question: Question): Question[] {
    const db = this.loadDb();
    const exists = db.questions.some((q) => q.id === question.id);
    const updated = exists
      ? db.questions.map((q) => (q.id === question.id ? question : q))
      : [question, ...db.questions];
    this.saveDb({ ...db, questions: updated });
    return updated;
  }

  deleteQuestion(questionId: string): Question[] {
    const db = this.loadDb();
    const updated = db.questions.filter((q) => q.id !== questionId);
    this.saveDb({ ...db, questions: updated });
    return updated;
  }

  getStudyModules(): StudyModule[] {
    return this.loadDb().studyModules;
  }

  saveStudyModule(module: StudyModule): StudyModule[] {
    const db = this.loadDb();
    const exists = db.studyModules.some((m) => m.id === module.id);
    const updated = exists
      ? db.studyModules.map((m) => (m.id === module.id ? module : m))
      : [...db.studyModules, module];
    this.saveDb({ ...db, studyModules: updated });
    return updated;
  }

  getEbooks(): EbookItem[] {
    return this.loadDb().ebooks;
  }

  saveEbook(ebook: EbookItem): EbookItem[] {
    const db = this.loadDb();
    const exists = db.ebooks.some((e) => e.id === ebook.id);
    const updated = exists
      ? db.ebooks.map((e) => (e.id === ebook.id ? ebook : e))
      : [ebook, ...db.ebooks];
    this.saveDb({ ...db, ebooks: updated });
    return updated;
  }

  deleteEbook(ebookId: string): EbookItem[] {
    const db = this.loadDb();
    const updated = db.ebooks.filter((e) => e.id !== ebookId);
    this.saveDb({ ...db, ebooks: updated });
    return updated;
  }

  getUserState(): UserState {
    const stored = safeReadStorage<Partial<UserState> | null>(USER_STORAGE_KEY, null);
    if (!stored) {
      safeWriteStorage(USER_STORAGE_KEY, DEFAULT_USER_STATE);
      return DEFAULT_USER_STATE;
    }
    return {
      profile: { ...DEFAULT_USER_STATE.profile, ...(stored.profile ?? {}) },
      preferences: { ...DEFAULT_USER_STATE.preferences, ...(stored.preferences ?? {}) },
      progress: {
        ...DEFAULT_USER_STATE.progress,
        ...(stored.progress ?? {}),
        answeredQuestions: stored.progress?.answeredQuestions ?? {},
        completedModuleIds: stored.progress?.completedModuleIds ?? [],
        readEbookIds: stored.progress?.readEbookIds ?? [],
        simulationHistory: stored.progress?.simulationHistory ?? [],
        dailyChallenges: stored.progress?.dailyChallenges ?? {},
      },
    };
  }

  saveUserState(userState: UserState): UserState {
    safeWriteStorage(USER_STORAGE_KEY, userState);
    return userState;
  }

  resetUserProgress(): UserState {
    const current = this.getUserState();
    const reset: UserState = {
      ...current,
      progress: DEFAULT_USER_STATE.progress,
    };
    safeWriteStorage(USER_STORAGE_KEY, reset);
    return reset;
  }

  verifyAdminPin(pin: string): boolean {
    return this.loadDb().adminPin === pin.trim();
  }

  updateAdminPin(currentPin: string, newPin: string): boolean {
    const db = this.loadDb();
    if (db.adminPin !== currentPin.trim() || newPin.trim().length < 4) {
      return false;
    }
    this.saveDb({ ...db, adminPin: newPin.trim() });
    return true;
  }

  exportAllData(): string {
    const payload = {
      exportedAt: new Date().toISOString(),
      database: this.loadDb(),
      userState: this.getUserState(),
    };
    return JSON.stringify(payload, null, 2);
  }

  importAllData(jsonString: string): { success: boolean; message: string } {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.database && Array.isArray(parsed.database.categories) && Array.isArray(parsed.database.questions)) {
        this.saveDb({
          ...INITIAL_DB_PAYLOAD,
          ...parsed.database,
        });
      } else {
        return { success: false, message: 'Estrutura de banco de dados inválida no ficheiro JSON.' };
      }
      if (parsed.userState && parsed.userState.progress) {
        this.saveUserState({
          ...DEFAULT_USER_STATE,
          ...parsed.userState,
        });
      }
      return { success: true, message: 'Dados importados e restaurados com sucesso.' };
    } catch {
      return { success: false, message: 'Não foi possível ler o ficheiro JSON selecionado.' };
    }
  }

  restoreSeedContent(): void {
    this.saveDb(INITIAL_DB_PAYLOAD);
  }
}

export const dataService: IDataService = new LocalStorageDataService();
