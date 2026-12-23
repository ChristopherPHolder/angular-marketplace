import { computed, inject, resource, signal } from '@angular/core';
import { ListingType } from '@marketplace/core/configuration/util';
import {
  BuildingBlocks,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';
import { freeSlug } from '@marketplace/toolkit/text';
import { kindsIn } from './kinds';

type All<Type> = Readonly<Record<string, Type>>;

/** Kinds of something in the draft, each with its own questions. */
export abstract class KindsStore<Type extends ListingType> {
  /** The part of the configuration they stand in. */
  protected abstract readonly section: 'catalog' | 'things';

  private readonly blocks = inject(BuildingBlocks);
  private readonly draft = inject(StudioDraft);
  private readonly known = resource({ loader: () => this.blocks.all() });
  private readonly opened = signal<string | undefined>(undefined);

  protected readonly all = computed(
    () => (this.draft.configuration()?.[this.section] ?? {}) as All<Type>,
  );
  readonly kinds = computed(() => kindsIn(this.all()));
  /** The one somebody works on. The preview beside it shows the same one. */
  readonly kind = computed(() => {
    const kinds = this.kinds();
    return kinds.find(({ name }) => name === this.opened()) ?? kinds.at(0);
  });
  /** How something can be asked, such as a number or a few choices. */
  readonly fieldTypes = computed(() =>
    this.known.hasValue() ? this.known.value().fieldTypes : [],
  );
  readonly isReady = computed(() => this.known.hasValue());

  /** One that isn't there opens the first. */
  open(kind: string | undefined): void {
    this.opened.set(kind);
  }

  labelOf(type: string): string {
    const known = this.fieldTypes().find(({ value }) => value === type);
    return known?.label ?? type;
  }

  change(kind: string, changes: Partial<Type>): void {
    const all = this.all();
    const before = all[kind];
    if (before) this.use({ ...all, [kind]: { ...before, ...changes } });
  }

  remove(kind: string): void {
    this.use(
      Object.fromEntries(
        Object.entries(this.all()).filter(([name]) => name !== kind),
      ),
    );
  }

  /** @returns its name */
  protected put(type: Type): string {
    const all = this.all();
    const name = freeSlug(type.label, Object.keys(all));
    this.use({ ...all, [name]: type });
    return name;
  }

  protected use(all: All<Type>): void {
    this.draft.edit({ [this.section]: all });
  }
}
