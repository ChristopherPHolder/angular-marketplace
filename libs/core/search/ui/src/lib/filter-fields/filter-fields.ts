import { Component, computed, inject, input, output } from '@angular/core';
import { AttributeFilters, OptionCounts } from '@marketplace/core/catalog/ui';
import { FilterValues, RangeFilter } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Select } from '@marketplace/design-system/select';

/** What is no attribute of the catalog. */
const OWN = ['price', 'currency'];

interface FilterPart {
  readonly name: string;
  /** All of the type without it. */
  readonly attributes?: readonly string[];
}

/** Questions the catalog of the market asks: which type, what price, and what only that type has. */
@Component({
  selector: 'core-filter-fields',
  imports: [AttributeFilters, FormField, Input, Select, TextPipe],
  templateUrl: './filter-fields.html',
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
    .list {
      display: block;
    }
    label {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
      min-block-size: 44px;
      input {
        inline-size: 20px;
        block-size: 20px;
        accent-color: var(--color-primary);
      }
    }
    legend {
      padding: 0;
      margin-block-end: calc(var(--space) * 2);
      font-weight: 600;
    }
  `,
})
export class FilterFields {
  readonly draft = input.required<FilterValues>();
  /**
   * What it asks after the type, in this order: attributes, `price` and
   * `currency`. The price and then everything the type has without it.
   */
  readonly asks = input<readonly string[]>([]);
  /** How many there are of what somebody can choose. */
  readonly counts = input<OptionCounts>({});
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

  /** Attributes next to each other are one part. */
  protected readonly parts = computed((): readonly FilterPart[] => {
    const asks = this.asks();
    if (!asks.length) return [{ name: 'price' }, { name: 'attributes' }];
    const parts: FilterPart[] = [];
    for (const name of asks) {
      const before = parts.at(-1);
      if (OWN.includes(name)) {
        parts.push({ name });
      } else if (before?.attributes) {
        parts[parts.length - 1] = {
          ...before,
          attributes: [...before.attributes, name],
        };
      } else {
        parts.push({ name: `from-${name}`, attributes: [name] });
      }
    }
    return parts;
  });
  protected readonly currencies = computed(() => {
    const { currency, selling } = this.market.configuration();
    return selling?.currencies ?? [currency];
  });
  protected readonly currency = computed(() => {
    const { currency } = this.draft();
    return Array.isArray(currency) ? String(currency[0] ?? '') : '';
  });

  protected withCurrency(currency: string): FilterValues {
    return { currency: currency ? [currency] : [] };
  }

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
