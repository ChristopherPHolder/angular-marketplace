import { Component, computed, signal } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { injectListing } from '@marketplace/product/basics/data-access';
import { Frame } from '@marketplace/product/basics/ui';
import { colorBetween } from '@marketplace/product/basics/util';
import { WEAR_METER } from '../wear-meter-options';
import { whatIsLeft } from '../what-is-left';

/** How much of each part is left, what has to be replaced first, and when. */
@Component({
  selector: 'product-wear-meter-widget',
  imports: [AmountPipe, Frame, SegmentedControl, SegmentedOption, TextPipe],
  templateUrl: './wear-meter-widget.html',
  styleUrl: './wear-meter-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class WearMeterWidget {
  protected readonly options = WEAR_METER.read(injectWidget().options);
  protected readonly listing = injectListing(
    this.options.whenEmpty,
    () => this.parts().length > 0,
  );

  /** How much somebody uses it, compared to others. */
  protected readonly use = signal('1');
  protected readonly uses = [
    { value: '0.5', label: 'A little' },
    { value: '1', label: 'As most do' },
    { value: '2', label: 'A lot' },
  ];

  /** What has to be replaced first comes first. */
  protected readonly parts = computed(() =>
    this.options.parts
      .flatMap((part) => {
        const measured = this.listing.amount(part.field);
        const left =
          measured && whatIsLeft(measured.value, part, Number(this.use()));
        if (!left) return [];
        const percent = Math.round(left.share * 100);
        return [
          {
            field: part.field,
            name: part.name || (this.listing.field(part.field)?.label ?? ''),
            measured,
            percent,
            color: colorBetween(left.share),
            state: this.stateOf(percent),
            when: whenText(left.years),
          },
        ];
      })
      .sort((a, b) => a.percent - b.percent),
  );
  protected readonly canAsk = computed(
    () => this.options.asks && this.parts().some(({ when }) => when),
  );

  private stateOf(percent: number): string {
    if (percent <= 0) return 'Has to be replaced';
    return percent < this.options.soonBelow ? 'Replace it soon' : '';
  }
}

/** In words that don't promise more than anybody can know. */
function whenText(years: number | undefined) {
  if (years === undefined || years <= 0) return undefined;
  if (years < 1) return { text: 'Lasts less than a year', count: 0 };
  const count = Math.round(years);
  return count === 1
    ? { text: 'Lasts about a year', count }
    : { text: 'Lasts about {count} years', count };
}
