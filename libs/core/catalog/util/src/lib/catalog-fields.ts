import { Service, Signal, computed, inject } from '@angular/core';
import {
  AttributeDefinition,
  MarketStore,
} from '@marketplace/core/configuration/util';

/**
 * What the settings of a widget offer when it shows one of the fields of a
 * listing. Everything the market's catalog has, unless somebody provides the
 * fields of the kind of listing being edited:
 * `{ provide: CatalogFields, useValue: { attributes } }`.
 */
@Service()
export class CatalogFields {
  private readonly market = inject(MarketStore);

  /** Each name once, even if several kinds of listing have it. */
  readonly attributes: Signal<readonly AttributeDefinition[]> = computed(() => {
    const { catalog } = this.market.configuration();
    const all = Object.values(catalog).flatMap(({ attributes }) => attributes);
    return [...new Map(all.map((one) => [one.name, one])).values()];
  });
}
