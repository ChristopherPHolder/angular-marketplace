import { Service, computed, signal } from '@angular/core';
import { EditedValue } from '@marketplace/core/editor/util';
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
  private readonly edited = new EditedValue<HallPlan>(EMPTY_HALL);
  private readonly inUse = signal<readonly string[]>([]);
  private readonly marked = signal(NOTHING);

  readonly plan = this.edited.value;
  /** Which of the floors somebody works on. Everything new goes there. */
  readonly floor = signal<string | undefined>(undefined);

  /** The ids of what is chosen. What was removed isn't chosen any more. */
  readonly chosen = computed((): ReadonlySet<string> => {
    const known = new Set(thingsOf(this.plan()).map(({ id }) => id));
    return new Set([...this.marked()].filter((id) => known.has(id)));
  });
  readonly chosenThings = computed(() =>
    thingsOf(this.plan()).filter(({ id }) => this.chosen().has(id)),
  );
  /** The one thing that is chosen, if it is only one. */
  readonly only = computed((): PlanThing | undefined => {
    const things = this.chosenThings();
    return things.length === 1 ? things[0] : undefined;
  });

  readonly isChanged = this.edited.isChanged;
  readonly canUndo = this.edited.canUndo;
  readonly canRedo = this.edited.canRedo;
  readonly problems = computed(() => hallProblems(this.plan()));
  /** The plan as it was before these changes, which still has every sold place. */
  readonly savedPlan = this.edited.saved;
  readonly numbers = computed(() => numbersOf(this.plan()));
  /** Sold or held places this plan doesn't have any more. */
  readonly missing = computed(() => missingPlaces(this.plan(), this.inUse()));
  readonly canSave = computed(
    () =>
      this.isChanged() &&
      !this.missing().length &&
      !this.problems().some(({ isSerious }) => isSerious),
  );

  start(plan: HallPlan, inUse: readonly string[] = []): void {
    this.edited.start(plan);
    this.inUse.set(inUse);
    this.floor.set(plan.floors?.[0]);
  }

  /** What is there now is what the backend knows. */
  markSaved(): void {
    this.edited.markSaved();
  }

  /** @param typedAt joins letters typed quickly into one step to undo */
  edit(change: (plan: HallPlan) => HallPlan, typedAt?: number): void {
    this.edited.edit(change, typedAt);
  }

  undo(): void {
    this.edited.undo();
  }

  redo(): void {
    this.edited.redo();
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
    const added = addThing(this.plan(), kind, at, this.floor());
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
    this.take(duplicateThings(this.plan(), this.chosen()));
  }

  mirror(): void {
    this.take(mirrorThings(this.plan(), this.chosen()));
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
}
