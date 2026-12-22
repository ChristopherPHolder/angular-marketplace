import { Component, computed, inject, signal } from '@angular/core';
import { Field } from '@marketplace/core/catalog/ui';
import { hasValue } from '@marketplace/core/catalog/util';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import {
  MyUnits,
  injectListing,
  unitIn,
} from '@marketplace/product/basics/data-access';
import { Frame } from '@marketplace/product/basics/ui';
import { FACT_TABLE } from '../fact-table-options';

/** These need more room than a line, and have widgets of their own. */
const TOO_LARGE = ['table', 'file', 'composition', 'schedule'];

/** The facts that matter for a kind of listing, in the measures people think in. */
@Component({
  selector: 'product-fact-table-widget',
  imports: [
    AmountPipe,
    Button,
    Field,
    Frame,
    SegmentedControl,
    SegmentedOption,
    TextPipe,
  ],
  templateUrl: './fact-table-widget.html',
  styleUrl: './fact-table-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class FactTableWidget {
  private readonly widget = injectWidget();
  protected readonly units = inject(MyUnits);
  protected readonly design = this.widget.design ?? 'table';
  protected readonly options = FACT_TABLE.read(this.widget.options);
  protected readonly listing = injectListing(
    this.options.whenEmpty,
    () => this.facts().length > 0,
  );
  protected readonly showsAll = signal(false);

  /** In the order the market asked for, or that of its catalog. */
  protected readonly facts = computed(() => {
    const all = this.listing.kind()?.attributes ?? [];
    const { fields } = this.options;
    const wanted = fields.length
      ? fields.flatMap((name) => this.listing.field(name) ?? [])
      : all.filter(({ type }) => !TOO_LARGE.includes(type));
    return wanted.flatMap((attribute) => {
      const value = this.listing.values()[attribute.name];
      if (!hasValue(value)) return [];
      const amount = this.listing.amount(attribute.name);
      return [
        {
          attribute,
          value,
          measure:
            amount && unitIn(amount.unit)
              ? this.units.convert(amount)
              : undefined,
        },
      ];
    });
  });
  protected readonly shown = computed(() =>
    this.showsAll() ? this.facts() : this.facts().slice(0, this.options.first),
  );
  protected readonly canSwitch = computed(
    () =>
      this.options.switchesUnits && this.facts().some(({ measure }) => measure),
  );

  protected switchTo(system: string): void {
    this.units.use(system === 'imperial' ? 'imperial' : 'metric');
  }
}
