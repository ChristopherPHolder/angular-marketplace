import {
  DestroyRef,
  Service,
  Signal,
  WritableSignal,
  computed,
  inject,
  linkedSignal,
  signal,
  untracked,
} from '@angular/core';
import { PageAddress } from './page-address';
import { PageKey, PageList } from './page-key';
import { PageMemory, SentLists } from './page-memory';

export interface ShareOptions {
  /** Held until this moment, such as seats. After that the value is gone. */
  readonly until?: string;
}

/** Something the widgets of a page share. Whoever sets it last wins. */
export interface PageValue<T> extends WritableSignal<T | undefined> {
  /** `undefined` takes it back. */
  set(value: T | undefined, options?: ShareOptions): void;
  /** Until when it is held, if it is. */
  readonly until: Signal<string | undefined>;
  /** Whether the time was up before anybody set something new. */
  readonly ranOut: Signal<boolean>;
}

/** What one widget added to a list, with the key it did that under. */
export type Contribution<T> = T & { readonly key: string };

interface Contributor {
  readonly list: string;
  readonly key: string;
  readonly entry: () => object | undefined;
}

/**
 * What the widgets of one page share without knowing each other. Every
 * `core-page-layout` has its own. What is outside of a page shares the one of the
 * app, and so does a test: `TestBed.inject(PageState).set(CHOSEN_QUANTITY, 2)`.
 *
 * Widgets use `readFromPage()`, `shareWithPage()` and `contributeToPage()`.
 */
@Service()
export class PageState {
  private readonly address = inject(PageAddress);
  private readonly memory = inject(PageMemory);

  private readonly about = signal<() => string>(() => '');
  private readonly page = computed(() => this.about()());
  private readonly contributors = signal<readonly Contributor[]>([]);
  /** Of widgets that wait to be hydrated. Each one is gone once its widget is there. */
  private readonly sent = linkedSignal<string, SentLists>({
    source: this.page,
    computation: (page) => this.memory.takeLists(page),
  });

  constructor() {
    const stop = this.memory.sendLists(() => [this.page(), this.allLists()]);
    inject(DestroyRef).onDestroy(stop);
  }

  /** Which page this is, and about what. Another one starts with nothing. */
  isAbout(page: () => string): void {
    this.about.set(page);
  }

  get<T>(key: PageKey<T>): T | undefined {
    if (key.address) return key.address.read(this.address.params());
    return this.memory.read(this.page(), key.name).value as T | undefined;
  }

  set<T>(
    key: PageKey<T>,
    value: T | undefined,
    { until }: ShareOptions = {},
  ): void {
    untracked(() => {
      const page = this.page();
      this.put(key, value);
      this.memory.keep(
        page,
        key.name,
        key.address ? { until } : { value, until },
        () => {
          // Somebody may be on another page by now, with an address of its own.
          if (this.page() === page) this.put(key, undefined);
          this.memory.keep(page, key.name, { ranOut: true });
        },
      );
    });
  }

  /** The same as one signal. */
  value<T>(key: PageKey<T>): PageValue<T> {
    const value = computed(() => this.get(key), { equal: isSame });
    const kept = computed(() => this.memory.read(this.page(), key.name));
    return Object.assign(value, {
      set: (next: T | undefined, options?: ShareOptions) =>
        this.set(key, next, options),
      update: (change: (value: T | undefined) => T | undefined) =>
        this.set(key, change(untracked(value))),
      asReadonly: () => value,
      until: computed(() => kept().until),
      ranOut: computed(() => kept().ranOut ?? false),
    }) as unknown as PageValue<T>;
  }

  /** What was added to a list, each key once. The last one to come wins. */
  list<T>({ name }: PageList<T>): Signal<readonly Contribution<T>[]> {
    return computed(
      () =>
        Object.entries(this.entriesOf(name)).map(
          ([key, entry]) => ({ ...entry, key }) as Contribution<T>,
        ),
      { equal: isSame },
    );
  }

  /** @returns what takes it away again */
  contribute<T>(
    { name: list }: PageList<T>,
    key: string,
    entry: () => T | undefined,
  ): () => void {
    const contributor: Contributor = {
      list,
      key,
      entry: entry as Contributor['entry'],
    };
    this.contributors.update((all) => [...all, contributor]);
    // From now on it speaks for itself, also when it has nothing to say.
    this.sent.update((lists) => {
      if (!lists[list]?.[key]) return lists;
      const others = Object.entries(lists[list]).filter(([one]) => one !== key);
      return { ...lists, [list]: Object.fromEntries(others) };
    });
    return () =>
      this.contributors.update((all) =>
        all.filter((one) => one !== contributor),
      );
  }

  private put<T>(key: PageKey<T>, value: T | undefined): void {
    if (!key.address) return;
    const { write } = key.address;
    const before = this.get(key);
    const old = before === undefined ? {} : write(before);
    this.address.change({
      ...Object.fromEntries(Object.keys(old).map((name) => [name, undefined])),
      ...(value === undefined ? {} : write(value)),
    });
  }

  private entriesOf(list: string): Record<string, object> {
    const entries: Record<string, object> = { ...this.sent()[list] };
    for (const one of this.contributors()) {
      const entry = one.list === list ? one.entry() : undefined;
      if (entry) entries[one.key] = entry;
    }
    return entries;
  }

  private allLists(): SentLists {
    const names = new Set(this.contributors().map(({ list }) => list));
    return Object.fromEntries(
      [...names].map((name) => [name, this.entriesOf(name)]),
    );
  }
}

/** It is all plain data, and often made anew with the same in it. */
function isSame(a: unknown, b: unknown): boolean {
  return a === b || JSON.stringify(a) === JSON.stringify(b);
}
