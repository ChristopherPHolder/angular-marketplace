import { Service, computed, signal } from '@angular/core';
import { EditHistory } from '@marketplace/core/editor/util';
import {
  EMPTY_HALL,
  HallPlan,
  HallPoint,
  hallProblems,
} from '@marketplace/toolkit/hall-plan';
import {
  Edge,
  NewThing,
  PlanThing,
  addThing,
  alignThings,
  changeThing,
  duplicateThings,
  markPlaces,
  mirrorThings,
  missingPlaces,
  moveThings,
  numbersOf,
  removeThings,
  spreadThings,
  thingsOf,
} from '@marketplace/venues/halls/util';

const NOTHING: ReadonlySet<string> = new Set();

/**
 * A plan while somebody works on it: what is chosen, what was before, and what
 * is wrong with it. An editor provides its own.
 */
@Service({ autoProvided: false })
export class PlanDraft {
  private readonly history = new EditHistory<HallPlan>();
  private readonly current = signal(EMPTY_HALL);
  private readonly saved = signal(EMPTY_HALL);
  private readonly inUse = signal<readonly string[]>([]);
  private readonly marked = signal(NOTHING);
  /** The history isn't a signal, so this says when to look at it again. */
  private readonly step = signal(0);

  readonly plan = this.current.asReadonly();
  /** Which of the floors somebody works on. Everything new goes there. */
  readonly floor = signal<string | undefined>(undefined);

  /** The ids of what is chosen. What was removed isn't chosen any more. */
  readonly chosen = computed((): ReadonlySet<string> => {
    const known = new Set(thingsOf(this.current()).map(({ id }) => id));
    return new Set([...this.marked()].filter((id) => known.has(id)));
  });
  readonly chosenThings = computed(() =>
    thingsOf(this.current()).filter(({ id }) => this.chosen().has(id)),
  );
  /** The one thing that is chosen, if it is only one. */
  readonly only = computed((): PlanThing | undefined => {
    const things = this.chosenThings();
    return things.length === 1 ? things[0] : undefined;
  });

  readonly isChanged = computed(() => this.current() !== this.saved());
  readonly canUndo = computed(() => {
    this.step();
    return this.history.canUndo;
  });
  readonly canRedo = computed(() => {
    this.step();
    return this.history.canRedo;
  });
  readonly problems = computed(() => hallProblems(this.current()));
  /** The plan as it was before these changes, which still has every sold place. */
  readonly savedPlan = this.saved.asReadonly();
  readonly numbers = computed(() => numbersOf(this.current()));
  /** Sold or held places this plan doesn't have any more. */
  readonly missing = computed(() =>
    missingPlaces(this.current(), this.inUse()),
  );
  readonly canSave = computed(
    () =>
      this.isChanged() &&
      !this.missing().length &&
      !this.problems().some(({ isSerious }) => isSerious),
  );

  start(plan: HallPlan, inUse: readonly string[] = []): void {
    this.current.set(plan);
    this.saved.set(plan);
    this.inUse.set(inUse);
    this.floor.set(plan.floors?.[0]);
  }

  /** What is there now is what the backend knows. */
  markSaved(): void {
    this.saved.set(this.current());
  }

  /** @param typedAt joins letters typed quickly into one step to undo */
  edit(change: (plan: HallPlan) => HallPlan, typedAt?: number): void {
    const before = this.current();
    const after = change(before);
    if (after === before) return;
    this.history.remember(before, typedAt);
    this.current.set(after);
    this.step.update((step) => step + 1);
  }

  undo(): void {
    this.show(this.history.undo(this.current()));
  }

  redo(): void {
    this.show(this.history.redo(this.current()));
  }

  choose(ids: Iterable<string>): void {
    this.marked.set(new Set(ids));
  }

  /** @param together keeps what was chosen, or lets go of this one */
  pick(id: string, together = false): void {
    if (!together) {
      // Dragging one of several takes all of them along.
      if (!this.chosen().has(id)) this.choose([id]);
      return;
    }
    const chosen = new Set(this.chosen());
    if (!chosen.delete(id)) chosen.add(id);
    this.choose(chosen);
  }

  add(kind: NewThing, at: HallPoint): void {
    const added = addThing(this.current(), kind, at, this.floor());
    this.edit(() => added.plan);
    this.choose([added.id]);
  }

  change<Thing extends PlanThing>(
    id: string,
    changes: Partial<Thing>,
    typedAt?: number,
  ): void {
    this.edit(
      (plan) => changeThing(plan, id, (thing) => ({ ...thing, ...changes })),
      typedAt,
    );
    if (changes.id !== undefined) this.choose([changes.id]);
  }

  moveBy(by: HallPoint): void {
    this.edit((plan) => moveThings(plan, this.chosen(), by));
  }

  remove(): void {
    this.edit((plan) => removeThings(plan, this.chosen()));
  }

  duplicate(): void {
    this.take(duplicateThings(this.current(), this.chosen()));
  }

  mirror(): void {
    this.take(mirrorThings(this.current(), this.chosen()));
  }

  align(edge: Edge): void {
    this.edit((plan) => alignThings(plan, this.chosen(), edge));
  }

  spread(way: 'across' | 'down'): void {
    this.edit((plan) => spreadThings(plan, this.chosen(), way));
  }

  mark(
    places: readonly string[],
    mark: Parameters<typeof markPlaces>[2],
  ): void {
    this.edit((plan) => markPlaces(plan, places, mark));
  }

  private take({
    plan,
    ids,
  }: {
    readonly plan: HallPlan;
    readonly ids: ReadonlySet<string>;
  }): void {
    this.edit(() => plan);
    this.choose(ids);
  }

  private show(plan: HallPlan | undefined): void {
    if (!plan) return;
    this.current.set(plan);
    this.step.update((step) => step + 1);
  }
}
