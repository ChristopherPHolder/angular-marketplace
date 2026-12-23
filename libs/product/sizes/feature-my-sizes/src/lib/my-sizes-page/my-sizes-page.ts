import { Component, computed, inject } from '@angular/core';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { FormField } from '@marketplace/design-system/form-field';
import { Select } from '@marketplace/design-system/select';
import { MySizes } from '@marketplace/product/sizes/data-access';
import { MeasureFields, UnitSwitch } from '@marketplace/product/sizes/ui';
import { measuresOf } from '@marketplace/product/sizes/util';

/** Somebody's measures, and which size that makes in everything sold here. */
@Component({
  selector: 'product-my-sizes-page',
  imports: [
    Button,
    EmptyState,
    FormField,
    MarketLink,
    MeasureFields,
    PageLayout,
    Select,
    Slot,
    TextPipe,
    UnitSwitch,
  ],
  templateUrl: './my-sizes-page.html',
  styleUrl: './my-sizes-page.scss',
})
export class MySizesPage {
  private readonly texts = inject(Texts);
  protected readonly my = inject(MySizes);

  protected readonly measures = computed(() => measuresOf(this.my.kinds()));
  protected readonly kinds = computed(() =>
    this.my.kinds().map(({ type, label, chart }) => {
      const mine = this.my.sizeOf(type, chart);
      const row = chart.rows.find(({ name }) => name === mine?.name);
      return {
        type,
        label,
        size: mine?.name ?? '',
        isSaid: mine?.from === 'said',
        // The other ways to say it, for shops elsewhere.
        others: chart.systems
          .slice(1)
          .flatMap((system) =>
            row?.cells[system.name]
              ? `${this.texts.text(system.label)} ${row.cells[system.name]}`
              : [],
          )
          .join(' · '),
        choices: [
          { value: '', label: this.texts.text('Not known') },
          ...chart.rows.map(({ name }) => ({ value: name, label: name })),
        ],
      };
    }),
  );

  constructor() {
    describePage(() => ({ title: this.texts.text('My sizes') }));
  }
}
