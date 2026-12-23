import { DestroyRef, Service, computed, inject, signal } from '@angular/core';
import { WorkflowsStore } from '@marketplace/automation/workflows/data-access';
import { Flow, readFlow, stepOf } from '@marketplace/automation/workflows/util';
import type { Workflow } from '@marketplace/entities/workflow/model';

/** Everything about a workflow somebody can change here. */
export interface FlowDraft {
  readonly flow: Flow;
  readonly details: Pick<
    Workflow,
    'name' | 'team' | 'purpose' | 'limitPerHour' | 'minutesSaved'
  >;
}

/** How long it waits for the next change before it saves. */
const PAUSE = 800;
/** More than anybody takes back. */
const MOST_TO_UNDO = 100;

/**
 * The workflow somebody works on: every change can be taken back, and is saved
 * by itself. Only publishing changes what runs.
 */
@Service({ autoProvided: false })
export class FlowEditing {
  private readonly store = inject(WorkflowsStore);
  private readonly draft = signal<FlowDraft | undefined>(undefined);
  private readonly past = signal<readonly FlowDraft[]>([]);
  private readonly future = signal<readonly FlowDraft[]>([]);
  /** What the last change was about. The next one about the same goes with it. */
  private topic: string | undefined;
  private saved: FlowDraft | undefined;
  private timer: ReturnType<typeof setTimeout> | undefined;

  readonly id = signal('');
  readonly ownerId = signal('');
  readonly state = signal<'saved' | 'changed' | 'saving' | 'failed'>('saved');
  /** Goes up whenever something else than the form changed what is in the form. */
  readonly round = signal(0);
  readonly flow = computed(
    () => this.draft()?.flow ?? { steps: [], links: [] },
  );
  readonly details = computed(() => this.draft()?.details);
  readonly canUndo = computed(() => this.past().length > 0);
  readonly canRedo = computed(() => this.future().length > 0);

  constructor() {
    // Whoever leaves in the middle of a word finds it again.
    inject(DestroyRef).onDestroy(() => void this.saveNow());
  }

  open(workflow: Workflow): void {
    if (workflow.id === this.id()) return;
    this.id.set(workflow.id);
    this.ownerId.set(workflow.ownerId);
    const { name, team, purpose, limitPerHour, minutesSaved } = workflow;
    this.saved = {
      flow: readFlow(workflow.definition),
      details: { name, team, purpose, limitPerHour, minutesSaved },
    };
    this.draft.set(this.saved);
    this.past.set([]);
    this.future.set([]);
    this.round.update((round) => round + 1);
  }

  /** @param topic such as the step somebody types in, so one undo takes back the whole word */
  change(change: (flow: Flow) => Flow, topic?: string): void {
    this.edit((draft) => ({ ...draft, flow: change(draft.flow) }), topic);
  }

  describe(details: Partial<FlowDraft['details']>): void {
    this.edit(
      (draft) => ({ ...draft, details: { ...draft.details, ...details } }),
      'details',
    );
  }

  undo(): void {
    this.travel(this.past, this.future);
  }

  redo(): void {
    this.travel(this.future, this.past);
  }

  has(stepId: string): boolean {
    return stepOf(this.flow(), stepId) !== undefined;
  }

  /** @returns whether everything is saved now */
  async saveNow(): Promise<boolean> {
    clearTimeout(this.timer);
    const draft = this.draft();
    if (!draft || draft === this.saved) return true;
    this.state.set('saving');
    try {
      const { purpose, ...details } = draft.details;
      await this.store.save(this.id(), {
        ...details,
        purpose: purpose ?? '',
        definition: { ...draft.flow },
      });
      this.saved = draft;
    } catch {
      this.state.set('failed');
      return false;
    }
    if (this.draft() !== draft) return this.saveNow();
    this.state.set('saved');
    return true;
  }

  private edit(change: (draft: FlowDraft) => FlowDraft, topic?: string): void {
    const before = this.draft();
    if (!before) return;
    const after = change(before);
    if (JSON.stringify(after) === JSON.stringify(before)) return;
    if (!topic || topic !== this.topic) {
      this.past.update((past) => [...past, before].slice(-MOST_TO_UNDO));
    }
    this.topic = topic;
    this.future.set([]);
    this.draft.set(after);
    this.saveSoon();
  }

  private travel(from: typeof this.past, to: typeof this.past): void {
    const now = this.draft();
    const next = from().at(-1);
    if (!now || !next) return;
    from.update((drafts) => drafts.slice(0, -1));
    to.update((drafts) => [...drafts, now]);
    this.topic = undefined;
    this.draft.set(next);
    this.round.update((round) => round + 1);
    this.saveSoon();
  }

  private saveSoon(): void {
    clearTimeout(this.timer);
    this.state.set('changed');
    this.timer = setTimeout(() => void this.saveNow(), PAUSE);
  }
}
