import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { rememberedHere } from '@marketplace/product/basics/data-access';
import { Frame } from '@marketplace/product/basics/ui';
import { roughly } from '@marketplace/product/basics/util';
import { MySizes, injectSizes } from '@marketplace/product/sizes/data-access';
import {
  MeasureFields,
  Measured,
  UnitSwitch,
} from '@marketplace/product/sizes/ui';
import { convert, readMeasures } from '@marketplace/product/sizes/util';
import { COMPARE_WITH_MINE } from '../compare-with-mine-options';
import { nearestTo } from '../nearest-to';

/**
 * Compares every size of this one with something somebody has at home and
 * likes: no tape around the body, and no names of sizes that mean little.
 */
@Component({
  selector: 'product-compare-with-mine-widget',
  imports: [Frame, MeasureFields, TextPipe, UnitSwitch],
  templateUrl: './compare-with-mine-widget.html',
  styleUrl: './compare-with-mine-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class CompareWithMineWidget {
  private readonly texts = inject(Texts);
  protected readonly my = inject(MySizes);
  protected readonly options = COMPARE_WITH_MINE.read(injectWidget().options);
  private readonly sizes = injectSizes(
    this.options,
    ({ measures }) => measures.length > 0,
  );
  protected readonly listing = this.sizes.listing;
  /** What they like isn't what they are, so it is kept apart from their own measures. */
  protected readonly mine = rememberedHere('one-i-like', readMeasures);

  protected readonly measures = computed(
    () => this.sizes.chart()?.measures ?? [],
  );
  protected readonly compared = computed(() => {
    const chart = this.sizes.chart();
    if (!chart) return [];
    return nearestTo(chart, this.mine()).map(({ row, differences }, index) => ({
      name: row.name,
      isNearest: index === 0,
      differences: differences.map(({ measure, by }) => ({
        measure,
        label: measure.label,
        ...this.say(by),
      })),
    }));
  });

  protected keep({ name, value }: Measured): void {
    const { [name]: _, ...others } = this.mine();
    this.mine.set(value ? { ...others, [name]: value } : others);
  }

  private say(by: number) {
    if (Math.abs(by) <= this.options.near) {
      return { isSame: true, text: this.texts.text('the same') };
    }
    const amount = this.texts.amount(
      roughly(convert(Math.abs(by), 'cm', this.my.unit())),
      this.my.unit(),
    );
    return {
      isSame: false,
      text:
        by > 0
          ? this.texts.text('{amount} more', { amount })
          : this.texts.text('{amount} less', { amount }),
    };
  }
}
