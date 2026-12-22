import { Component, computed, inject, input, output } from '@angular/core';
import { AttributeFilters } from '@marketplace/core/catalog/ui';
import { FilterValues, RangeFilter } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Select } from '@marketplace/design-system/select';

export type FilterQuestion = 'type' | 'price' | 'attributes';
const ALL: readonly FilterQuestion[] = ['type', 'price', 'attributes'];

/** What the catalog of the market lets people choose by. */
@Component({
  selector: 'search-results-page-filter-fields',
  imports: [AttributeFilters, FormField, Input, Select, TextPipe],
  templateUrl: './results-page-filter-fields.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 5);
      align-content: start;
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
  `,
})
export class ResultsPageFilterFields {
  readonly draft = input.required<FilterValues>();
  readonly asks = input<readonly FilterQuestion[]>(ALL);
  /** Only what is different now. */
  readonly changed = output<FilterValues>();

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
  /** The one somebody chose, or the only one there is. */
  protected readonly type = computed(() => {
    const { type } = this.draft();
    if (Array.isArray(type)) return String(type[0] ?? '');
    return this.types().length === 1 ? this.types()[0].value : '';
  });
  protected readonly price = computed((): RangeFilter => {
    const { price } = this.draft();
    return typeof price === 'object' && !Array.isArray(price)
      ? (price as RangeFilter)
      : {};
  });

  /** Another type has other attributes, so only the price stays. */
  protected ofType(type: string): FilterValues {
    const { price = [] } = this.draft();
    return this.withCleared({ price, type: type ? [type] : [] });
  }

  protected withPrice(typed: {
    readonly min?: string;
    readonly max?: string;
  }): FilterValues {
    const limits = Object.entries(typed).map(([end, value]) => [
      end,
      value ? Number(value) : undefined,
    ]);
    return { price: { ...this.price(), ...Object.fromEntries(limits) } };
  }

  /** What isn’t chosen any more has to be said, or it would stay. */
  protected withCleared(after: FilterValues): FilterValues {
    const gone = Object.keys(this.draft()).filter((name) => !(name in after));
    return { ...after, ...Object.fromEntries(gone.map((name) => [name, []])) };
  }
}
