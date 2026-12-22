import {
  DestroyRef,
  EnvironmentProviders,
  InjectionToken,
  Service,
  Type,
  effect,
  inject,
  makeEnvironmentProviders,
} from '@angular/core';
import { FormValues, isEmpty } from '@marketplace/core/forms/util';

/** Where drafts are kept. `BrowserStorage` from `core/storage/util` fits. */
export interface DraftStorage {
  get<T>(key: string): T | undefined;
  set(key: string, value: unknown): void;
  remove(key: string): void;
}

export interface FormDraft {
  readonly values: FormValues;
  /** In milliseconds since 1970. */
  readonly savedAt: number;
}

/** Without a storage, drafts last until the page is closed. */
const DRAFT_STORAGE = new InjectionToken<DraftStorage>('DraftStorage', {
  factory: () => {
    const drafts = new Map<string, unknown>();
    return {
      get: <T>(key: string) => drafts.get(key) as T | undefined,
      set: (key, value) => void drafts.set(key, value),
      remove: (key) => void drafts.delete(key),
    };
  },
});

const DAY = 24 * 60 * 60 * 1000;
const KEPT_FOR = 30 * DAY;
const PAUSE = 500;

/** `provideFormDrafts(BrowserStorage)` lets drafts survive closing the page. */
export function provideFormDrafts(
  storage: Type<DraftStorage> | (abstract new () => DraftStorage),
): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: DRAFT_STORAGE, useExisting: storage },
  ]);
}

/** Keeps what somebody typed, so an accident doesn't cost them their work. */
@Service()
export class FormDrafts {
  private readonly storage = inject(DRAFT_STORAGE);
  private readonly open = new Map<string, Set<(values: FormValues) => void>>();

  /** @param form what is being written, such as `listing:demo:12` */
  keep(form: string, values: FormValues): void {
    if (Object.values(values).every(isNothing)) return this.discard(form);
    const draft: FormDraft = { values, savedAt: Date.now() };
    this.storage.set(key(form), draft);
  }

  find(form: string): FormDraft | undefined {
    const draft = this.storage.get<FormDraft>(key(form));
    if (!draft) return undefined;
    if (Date.now() - draft.savedAt < KEPT_FOR) return draft;
    this.discard(form);
    return undefined;
  }

  /**
   * Fills in part of a form from somewhere else on the page, such as a saved
   * address. A form that opens later finds it as well.
   */
  offer(form: string, values: FormValues): void {
    this.keep(form, { ...this.find(form)?.values, ...values });
    this.open.get(form)?.forEach((take) => take(values));
  }

  /** What others fill in while a form is open. Call it where `inject()` works. */
  onOffer(form: string, take: (values: FormValues) => void): void {
    const takers = this.open.get(form) ?? new Set();
    this.open.set(form, takers.add(take));
    inject(DestroyRef).onDestroy(() => {
      takers.delete(take);
      if (!takers.size) this.open.delete(form);
    });
  }

  /** Once it is sent, or when somebody starts over. */
  discard(form: string): void {
    this.storage.remove(key(form));
  }

  /**
   * Keeps a draft from now on, shortly after each change. Call it where
   * `inject()` works; it stops when that component is gone.
   */
  autosave(form: string, values: () => FormValues | undefined): void {
    let save: (() => void) | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const saveNow = () => {
      clearTimeout(timer);
      save?.();
      save = undefined;
    };
    effect(() => {
      const current = values();
      clearTimeout(timer);
      save = current && (() => this.keep(form, current));
      timer = setTimeout(saveNow, PAUSE);
    });
    // Leaving within the pause must not lose the last words.
    inject(DestroyRef).onDestroy(saveNow);
  }
}

const key = (form: string) => `draft:${form}`;

function isNothing(value: unknown): boolean {
  return isEmpty(value) || value === false;
}
