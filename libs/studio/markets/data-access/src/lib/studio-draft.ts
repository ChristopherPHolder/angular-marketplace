import {
  DOCUMENT,
  DestroyRef,
  ResourceRef,
  Service,
  computed,
  inject,
  linkedSignal,
  resource,
  signal,
  untracked,
} from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import {
  MarketConfiguration,
  MarketStore,
} from '@marketplace/core/configuration/util';
import { LiveChanges, Realtime } from '@marketplace/core/realtime/util';
import { NO_STEPS, forget, hasStep, remember, travel } from './edit-steps';

/** Whole sections of a configuration, such as the theme. The address of a market never changes. */
export type Changes = Partial<Omit<MarketConfiguration, 'market'>>;
export type SectionName = keyof Changes;

/** Why something can't be published yet. */
export interface DraftProblem {
  readonly section: SectionName;
  readonly text: string;
}

export interface Version {
  readonly number: number;
  readonly publishedAt: string;
  /** Nobody, for what the market started with. */
  readonly by?: string;
  readonly note?: string;
  readonly sections: readonly SectionName[];
}

/** What becomes visible by itself, at a moment somebody chose. */
export interface PublishingPlan {
  readonly at: string;
  readonly by: string;
  readonly note?: string;
  readonly sections: readonly SectionName[];
}

interface SavedDraft {
  readonly plan?: PublishingPlan;
  readonly revision: number;
  readonly published: MarketConfiguration;
  readonly changes: Changes;
  readonly changedAt?: string;
  readonly by?: string;
  readonly problems: readonly DraftProblem[];
  readonly isOpen: boolean;
}

/**
 * What a market is about to become. Three layers, and a later one wins: what
 * people see now, what was saved since, and what is being edited in this
 * window. Every page of the studio works on this one draft.
 */
@Service()
export class StudioDraft {
  private readonly api = inject(ApiClient);
  private readonly store = inject(MarketStore);

  /** The one whose studio is open. */
  readonly market = computed(() => this.store.configuration().market);

  private readonly loading = resource({
    id: `draft:${untracked(this.market)}`,
    params: () => this.market() || undefined,
    loader: ({ params }) => this.api.get<SavedDraft>(`markets/${params}/draft`),
  });
  private readonly draft = computed(() =>
    this.loading.hasValue() ? this.loading.value() : undefined,
  );
  private readonly edits = linkedSignal<string, Changes>({
    source: this.market,
    computation: () => ({}),
  });
  private readonly steps = linkedSignal({
    source: this.market,
    computation: () => NO_STEPS,
  });
  private readonly versionsRead = signal(0);

  readonly error = this.loading.error;
  /** What people see now. Another one only when that changed, not with every save. */
  readonly published = computed(() => this.draft()?.published, {
    equal: isSame,
  });
  /** With everything that is saved or being edited. Missing while it loads. */
  readonly configuration = computed((): MarketConfiguration | undefined => {
    const draft = this.draft();
    return draft && { ...draft.published, ...draft.changes, ...this.edits() };
  });
  /** What is different from what people see now, also when it isn't saved. */
  readonly changes = computed(
    (): Changes => ({ ...this.draft()?.changes, ...this.edits() }),
  );
  /** Saved, and waiting to be published. */
  readonly waiting = computed(() => namesIn(this.draft()?.changes));
  /** Changed in this window, and not saved yet. */
  readonly unsaved = computed(() => namesIn(this.edits()));
  readonly problems = computed(() => this.draft()?.problems ?? []);
  readonly changedAt = computed(() => this.draft()?.changedAt);
  readonly changedBy = computed(() => this.draft()?.by);

  /** What was planned, exactly as the draft was then. */
  readonly plan = computed(() => this.draft()?.plan);
  /**
   * Whether anybody but the people who run markets sees it. A new one waits
   * until somebody opens it. Unknown counts as open, so nothing promises a
   * privacy that isn't there.
   */
  readonly isOpen = computed(() => this.draft()?.isOpen ?? true);

  constructor() {
    const stop = inject(LiveChanges).listen(
      ({ kind, id }) => kind === 'market' && id === this.market(),
      () => this.follow(),
    );
    inject(DestroyRef).onDestroy(stop);
    // Where no connection stays open, whoever comes back from their agent to
    // this window sees what it did.
    const { defaultView } = inject(DOCUMENT);
    const realtime = inject(Realtime, { optional: true });
    const back = () => realtime?.status() !== 'connected' && this.follow();
    defaultView?.addEventListener('focus', back);
    inject(DestroyRef).onDestroy(() =>
      defaultView?.removeEventListener('focus', back),
    );
  }

  reload(): void {
    this.loading.reload();
  }

  /**
   * Shows what somebody else did to the draft, such as an agent. Not under the
   * hands of whoever edits it here: they hear about it when they save.
   */
  private follow(): void {
    if (this.draft() && !this.unsaved().length) this.reload();
  }

  /** Shows in the preview at once. Nobody else sees it before it is saved. */
  edit(changes: Changes): void {
    const draft = this.draft();
    if (!draft) return;
    const saved: MarketConfiguration = { ...draft.published, ...draft.changes };
    this.steps.update((steps) =>
      remember(steps, this.edits(), Object.keys(changes), Date.now()),
    );
    this.edits.update((edits) =>
      only(
        { ...edits, ...changes },
        (name, value) => !isSame(value, saved[name]),
      ),
    );
  }

  /**
   * Whether these are sections as they have to be, and what they would keep
   * from being published. For changes that no field of ours made. Rejects with
   * what is wrong with them.
   */
  check(changes: Changes): Promise<{
    /** Without what isn't a section. */
    readonly changes: Changes;
    readonly problems: readonly DraftProblem[];
  }> {
    return this.api.post(this.path('draft/check'), { changes });
  }

  /**
   * What a preview shows beside an editor of these sections. In an open market
   * only they differ from what people see. One that nobody has seen yet shows
   * every decision so far, as it will open.
   */
  toPreview(...sections: readonly SectionName[]): Changes {
    const changes = this.changes();
    return this.isOpen()
      ? only(changes, (name) => sections.includes(name))
      : changes;
  }

  isEdited(...sections: readonly SectionName[]): boolean {
    return this.unsaved().some((name) => sections.includes(name));
  }

  /** There is a change of these sections to take back, or to make again. */
  canGo(
    direction: 'back' | 'forward',
    ...sections: readonly SectionName[]
  ): boolean {
    const { past, future } = this.steps();
    return hasStep(direction === 'back' ? past : future, sections);
  }

  /** One change back, or the one that was taken back again. */
  go(direction: 'back' | 'forward', ...sections: readonly SectionName[]): void {
    const gone = travel(this.steps(), direction, this.edits(), sections);
    if (!gone) return;
    this.steps.set(gone.steps);
    this.edits.set(gone.edits as Changes);
  }

  /** Back to what was saved last. */
  undo(...sections: readonly SectionName[]): void {
    this.steps.update((steps) => forget(steps, sections));
    this.edits.update((edits) =>
      only(edits, (name) => !sections.includes(name)),
    );
  }

  /** Rejects with an `ApiError`, which is a conflict when somebody else was faster. */
  async save(...sections: readonly SectionName[]): Promise<void> {
    const changes = only(this.edits(), (name) => sections.includes(name));
    if (!namesIn(changes).length) return;
    await this.send(changes);
    this.undo(...sections);
  }

  /** Gives sections back to what people see now. */
  async discard(...sections: readonly SectionName[]): Promise<void> {
    await this.send(Object.fromEntries(sections.map((name) => [name, null])));
    this.undo(...sections);
  }

  /** From now on everybody sees it. */
  async publish(note?: string): Promise<Version> {
    const version = await this.api.post<Version>(this.path('versions'), {
      revision: this.draft()?.revision,
      note: note || undefined,
    });
    this.versionsRead.update((times) => times + 1);
    await this.startAfresh();
    return version;
  }

  /**
   * Lets everybody in, with everything that was set up: what is being edited
   * is saved first, and nothing stays a draft.
   */
  async open(): Promise<void> {
    await this.save(...this.unsaved());
    const draft = await this.api.post<SavedDraft>(this.path('opening'), {
      revision: this.draft()?.revision,
    });
    this.versionsRead.update((times) => times + 1);
    this.loading.set(draft);
  }

  /**
   * What is saved now becomes visible at that moment, whatever is changed until
   * then. It replaces an earlier plan.
   */
  async schedule(at: Date, note?: string): Promise<void> {
    const plan = await this.api.put<PublishingPlan>(this.path('plan'), {
      revision: this.draft()?.revision,
      at: at.toISOString(),
      note: note || undefined,
    });
    this.loading.update((draft) => draft && { ...draft, plan });
  }

  /** What was changed stays in the draft. */
  async cancelPlan(): Promise<void> {
    await this.api.delete(this.path('plan'));
    this.loading.update((draft) => draft && { ...draft, plan: undefined });
  }

  /** Everybody sees again what they saw before the latest version. */
  async takeBack(): Promise<Version> {
    const [, before] = await this.api.get<readonly Version[]>(
      this.path('versions'),
    );
    if (!before) throw new Error('This is the first version');
    // Only the draft goes back here, and it holds nothing else right after publishing.
    await this.restore(before.number);
    return this.publish(`Back to version ${before.number}`);
  }

  /** What people saw with a version. Call it where `inject()` works. */
  configurationOf(
    version: () => number | undefined,
  ): ResourceRef<MarketConfiguration | undefined> {
    return resource({
      params: version,
      loader: ({ params }) =>
        this.api.get<MarketConfiguration>(this.path(`versions/${params}`)),
    });
  }

  /** Makes a draft of an earlier version, to look at before it is published. */
  async restore(number: number): Promise<void> {
    const draft = await this.api.post<SavedDraft>(
      this.path(`versions/${number}/restore`),
      { revision: this.draft()?.revision },
    );
    this.edits.set({});
    this.steps.set(NO_STEPS);
    this.loading.set(draft);
  }

  /** Everything that was ever published, the latest first. Call it where `inject()` works. */
  versions(): ResourceRef<readonly Version[] | undefined> {
    return resource({
      id: this.path('versions'),
      params: () => ({
        path: this.path('versions'),
        read: this.versionsRead(),
      }),
      loader: ({ params }) => this.api.get<readonly Version[]>(params.path),
    });
  }

  /** The next change builds on what was just published. */
  private async startAfresh(): Promise<void> {
    try {
      this.loading.set(await this.api.get<SavedDraft>(this.path('draft')));
    } catch {
      // It is published. Only the draft has to be asked for again.
      this.loading.reload();
    }
  }

  private async send(
    changes: Readonly<Partial<Record<SectionName, unknown>>>,
  ): Promise<void> {
    const draft = await this.api.post<SavedDraft>(this.path('draft'), {
      revision: this.draft()?.revision,
      changes,
    });
    this.loading.set(draft);
  }

  private path(of: string): string {
    return `markets/${this.market()}/${of}`;
  }
}

const namesIn = (changes: Changes = {}) =>
  Object.keys(changes) as readonly SectionName[];

function only(
  changes: Changes,
  keep: (name: SectionName, value: unknown) => boolean,
): Changes {
  return Object.fromEntries(
    Object.entries(changes).filter(([name, value]) =>
      keep(name as SectionName, value),
    ),
  );
}

/** Configuration is plain data. */
const isSame = (one: unknown, other: unknown) =>
  JSON.stringify(one) === JSON.stringify(other);
