import {
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { AttributeFilters } from '@marketplace/core/catalog/ui';
import {
  FilterValues,
  RangeFilter,
  isFilterSet,
} from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import { Select } from '@marketplace/design-system/select';
import { FilterDraft } from '@marketplace/interactions/applying-filters';
import { typeOf } from '@marketplace/toolkit/files';

/**
 * What the catalog of the market lets people choose by. Folded away where
 * there is little room.
 */
@Component({
  selector: 'search-results-page-filters',
  imports: [
    AttributeFilters,
    Badge,
    Button,
    FilterDraft,
    FormField,
    Icon,
    Input,
    Select,
    TextPipe,
  ],
  templateUrl: './results-page-filters.html',
  styles: `
    form {
      display: none;
      gap: calc(var(--space) * 5);
      margin-block-start: calc(var(--space) * 4);
    }
    form.open {
      display: grid;
    }
    fieldset {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: calc(var(--space) * 2);
      min-inline-size: 0;
      margin: 0;
      padding: 0;
      border: 0;
    }
    legend {
      padding: 0;
      margin-block-end: calc(var(--space) * 2);
      font-weight: 600;
    }
    .buttons {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
    }
    @media (width >= 60rem) {
      .toggle {
        display: none;
      }
      form {
        display: grid;
        margin: 0;
      }
    }
  `,
})
export class ResultsPageFilters {
  readonly filters = input.required<FilterValues>();
  readonly filtersChange = output<FilterValues>();

  private readonly market = inject(MarketStore);
  protected readonly catalog = computed(
    () => this.market.configuration().catalog,
  );
  protected readonly types = computed(() =>
    Object.entries(this.catalog()).map(([value, { label }]) => ({
      value,
      label,
    })),
  );
  protected readonly isOpen = signal(false);
  protected readonly count = computed(
    () => Object.values(this.filters()).filter(isFilterSet).length,
  );

  /** The one somebody chose, or the only one there is. */
  protected typeOf({ type }: FilterValues): string {
    if (Array.isArray(type)) return String(type[0] ?? '');
    return this.types().length === 1 ? this.types()[0].value : '';
  }

  /** Another type has other attributes, so only the price stays. */
  protected ofType(type: string, filters: FilterValues): FilterValues {
    const { price = [] } = filters;
    return this.withCleared(filters, { price, type: type ? [type] : [] });
  }

  protected priceOf({ price }: FilterValues): RangeFilter {
    return typeof price === 'object' && !Array.isArray(price)
      ? (price as RangeFilter)
      : {};
  }

  protected withPrice(
    filters: FilterValues,
    typed: { readonly min?: string; readonly max?: string },
  ): FilterValues {
    const limits = Object.entries(typed).map(([end, value]) => [
      end,
      value ? Number(value) : undefined,
    ]);
    return {
      price: { ...this.priceOf(filters), ...Object.fromEntries(limits) },
    };
  }

  /** What isn’t chosen any more has to be said, or it would stay. */
  protected withCleared(
    before: FilterValues,
    after: FilterValues,
  ): FilterValues {
    const gone = Object.keys(before).filter((name) => !(name in after));
    return { ...after, ...Object.fromEntries(gone.map((name) => [name, []])) };
  }
}
