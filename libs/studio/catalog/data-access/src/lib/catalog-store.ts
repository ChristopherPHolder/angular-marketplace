import { Service, computed } from '@angular/core';
import {
  AttributeDefinition,
  ListingType,
} from '@marketplace/core/configuration/util';
import { attributeUses } from './kinds';
import { KindsStore } from './kinds-store';

/** What can be sold in a market, and what is asked about it. Works on the draft. */
@Service()
export class CatalogStore extends KindsStore<ListingType> {
  protected readonly section = 'catalog';
  readonly uses = computed(() => attributeUses(this.kinds()));

  /**
   * @param like a kind whose questions it starts with
   * @returns its name
   */
  add(label: string, like?: string): string {
    const model = like === undefined ? undefined : this.all()[like];
    return this.put({ attributes: [], ...model, label });
  }

  /** Every kind that asks this asks it like this from now on. */
  unify(attribute: AttributeDefinition): void {
    const catalog = Object.entries(this.all()).map(([name, type]) => [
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
}
