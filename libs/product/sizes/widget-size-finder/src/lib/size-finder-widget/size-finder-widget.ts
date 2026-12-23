import { Component, computed, inject, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { Link } from '@marketplace/design-system/link';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { Frame } from '@marketplace/product/basics/ui';
import { MySizes, injectSizes } from '@marketplace/product/sizes/data-access';
import { MeasureFields, UnitSwitch } from '@marketplace/product/sizes/ui';
import { Sits, Wish, findSize } from '@marketplace/product/sizes/util';
import { SIZE_FINDER } from '../size-finder-options';

const SITS: Readonly<Record<Sits['how'], string>> = {
  tight: 'a little tight',
  right: 'just right',
  loose: 'loose',
};
const WISHES: Readonly<Record<Wish, string>> = {
  close: 'Close-fitting',
  normal: 'Normal',
  loose: 'Loose',
};

/** Asks for a few measures, and says which size to take and how it sits. */
@Component({
  selector: 'product-size-finder-widget',
  imports: [
    Alert,
    Frame,
    Link,
    MarketLink,
    MeasureFields,
    SegmentedControl,
    SegmentedOption,
    TextPipe,
    UnitSwitch,
  ],
  templateUrl: './size-finder-widget.html',
  styleUrl: './size-finder-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class SizeFinderWidget {
  private readonly texts = inject(Texts);
  protected readonly my = inject(MySizes);
  protected readonly options = SIZE_FINDER.read(injectWidget().options);
  protected readonly sizes = injectSizes(
    this.options,
    ({ measures }) => measures.length > 0,
  );
  protected readonly listing = this.sizes.listing;
  protected readonly wishes = Object.entries(WISHES).map(([value, label]) => ({
    value,
    label,
  }));
  protected readonly wish = signal('normal');

  protected readonly measures = computed(
    () => this.sizes.chart()?.measures ?? [],
  );
  protected readonly found = computed(() => {
    const chart = this.sizes.chart();
    return chart && findSize(chart, this.my.measures(), this.wish() as Wish);
  });
  protected readonly answer = computed(() => {
    const found = this.found();
    if (!found) return undefined;
    if (found.is !== 'found') {
      return {
        tone: 'warning' as const,
        text:
          found.is === 'too-large'
            ? this.texts.text('Even the largest size is too small for you')
            : this.texts.text('Even the smallest size is too big for you'),
        sits: [],
      };
    }
    return {
      tone: 'success' as const,
      text: this.texts.text('Take size {size}', { size: found.row.name }),
      sits: found.sits.map(({ measure, how }) => ({
        label:
          this.measures().find(({ name }) => name === measure)?.label ?? '',
        how: SITS[how],
      })),
      next:
        found.next &&
        this.texts.text('You are close to {size}. Try both if you can', {
          size: found.next.name,
        }),
    };
  });
}
