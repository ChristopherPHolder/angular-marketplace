import { Service, computed, inject } from '@angular/core';
import {
  AttributeDefinition,
  OwnedKind,
} from '@marketplace/core/configuration/util';
import { CatalogStore } from './catalog-store';
import { attributeUses } from './kinds';
import { KindsStore } from './kinds-store';
import { comparisonOf, kindsFor } from './things';

/** What people own and buy for, and what that is compared with. Works on the draft. */
@Service()
export class ThingsStore extends KindsStore<OwnedKind> {
  protected readonly section = 'things';
  private readonly catalog = inject(CatalogStore);

  /** What the open one and each kind of listing it goes with can be compared by. */
  readonly comparisons = computed(() => {
    const thing = this.kind();
    if (!thing) return [];
    return kindsFor(thing, this.catalog.kinds()).map((kind) =>
      comparisonOf(thing, kind),
    );
  });
  /** Listings come first: only what they ask as well can be compared. */
  readonly uses = computed(() => {
    const thing = this.kind();
    const kinds = thing ? kindsFor(thing, this.catalog.kinds()) : [];
    return attributeUses([...kinds, ...this.kinds()]);
  });

  /**
   * @param like questions it starts with, such as those of a kind of listing
   * @returns its name
   */
  add(label: string, like?: OwnedKind): string {
    return this.put({
      attributes: (like?.attributes ?? []).map(asOwned),
      ...(like?.goesWith && { goesWith: like.goesWith }),
      label,
    });
  }

  /** Nothing chosen is a choice as well: it goes with none of them. */
  goWith(thing: string, kinds: readonly string[] | undefined): void {
    this.change(thing, { goesWith: kinds });
  }
}

/** Nobody filters what they own, and nobody has to know everything about it. */
export const asOwned = (
  attribute: AttributeDefinition,
): AttributeDefinition => ({
  ...attribute,
  filter: undefined,
  required: undefined,
});
