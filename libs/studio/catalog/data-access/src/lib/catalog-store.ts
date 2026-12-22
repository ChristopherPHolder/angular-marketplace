import { Service, computed, inject, resource, signal } from '@angular/core';
import {
  AttributeDefinition,
  ListingType,
} from '@marketplace/core/configuration/util';
import {
  BuildingBlocks,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';
import { Catalog, attributeUses, freeName, kindsIn } from './kinds';

/** What can be sold in a market, and what is asked about it. Works on the draft. */
@Service()
export class CatalogStore {
  private readonly blocks = inject(BuildingBlocks);
  private readonly draft = inject(StudioDraft);
  private readonly all = resource({ loader: () => this.blocks.all() });
  private readonly opened = signal<string | undefined>(undefined);

  private readonly catalog = computed(
    (): Catalog => this.draft.configuration()?.catalog ?? {},
  );
  readonly kinds = computed(() => kindsIn(this.catalog()));
  /** The one somebody works on. The preview beside it shows the same one. */
  readonly kind = computed(() => {
    const kinds = this.kinds();
    return kinds.find(({ name }) => name === this.opened()) ?? kinds.at(0);
  });
  readonly uses = computed(() => attributeUses(this.kinds()));
  /** How something can be asked, such as a number or a few choices. */
  readonly fieldTypes = computed(() =>
    this.all.hasValue() ? this.all.value().fieldTypes : [],
  );
  readonly isReady = computed(() => this.all.hasValue());

  /** One that isn't there opens the first. */
  open(kind: string | undefined): void {
    this.opened.set(kind);
  }

  labelOf(type: string): string {
    const known = this.fieldTypes().find(({ value }) => value === type);
    return known?.label ?? type;
  }

  /**
   * @param like a kind whose questions it starts with
   * @returns its name
   */
  add(label: string, like?: string): string {
    const catalog = this.catalog();
    const name = freeName(label, Object.keys(catalog));
    const model = like === undefined ? undefined : catalog[like];
    this.use({ ...catalog, [name]: { attributes: [], ...model, label } });
    return name;
  }

  change(kind: string, changes: Partial<ListingType>): void {
    const catalog = this.catalog();
    const before = catalog[kind];
    if (before) this.use({ ...catalog, [kind]: { ...before, ...changes } });
  }

  remove(kind: string): void {
    const others = this.kinds().filter(({ name }) => name !== kind);
    this.use(
      Object.fromEntries(others.map(({ name, ...type }) => [name, type])),
    );
  }

  /** @returns the name of the new question */
  ask(
    kind: string,
    { label, type }: Pick<AttributeDefinition, 'label' | 'type'>,
  ): string {
    const before = this.attributesOf(kind);
    const name = freeName(
      label,
      before.map((one) => one.name),
    );
    this.change(kind, { attributes: [...before, { name, label, type }] });
    return name;
  }

  /** Asks what another kind asks already, in the same way. */
  take(kind: string, attribute: AttributeDefinition): void {
    const before = this.attributesOf(kind);
    if (before.some(({ name }) => name === attribute.name)) return;
    this.change(kind, { attributes: [...before, attribute] });
  }

  changeAttribute(kind: string, attribute: AttributeDefinition): void {
    const attributes = this.attributesOf(kind).map((one) =>
      one.name === attribute.name ? attribute : one,
    );
    this.change(kind, { attributes });
  }

  drop(kind: string, attribute: string): void {
    const attributes = this.attributesOf(kind).filter(
      ({ name }) => name !== attribute,
    );
    this.change(kind, { attributes });
  }

  /** Every kind that asks this asks it like this from now on. */
  unify(attribute: AttributeDefinition): void {
    const catalog = Object.entries(this.catalog()).map(([name, type]) => [
      name,
      {
        ...type,
        attributes: type.attributes.map((one) =>
          one.name === attribute.name ? attribute : one,
        ),
      },
    ]);
    this.use(Object.fromEntries(catalog));
  }

  private attributesOf(kind: string): readonly AttributeDefinition[] {
    return this.catalog()[kind]?.attributes ?? [];
  }

  private use(catalog: Catalog): void {
    this.draft.edit({ catalog });
  }
}
