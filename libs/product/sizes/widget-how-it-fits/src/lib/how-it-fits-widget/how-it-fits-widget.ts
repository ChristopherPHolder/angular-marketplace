import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Scale } from '@marketplace/design-system/scale';
import { injectListing } from '@marketplace/product/basics/data-access';
import { CellPipe, Frame } from '@marketplace/product/basics/ui';
import { MySizes } from '@marketplace/product/sizes/data-access';
import { chartOf, sizeAfter } from '@marketplace/product/sizes/util';
import { HOW_IT_FITS } from '../how-it-fits-options';

/**
 * Whether it runs small or large, which size that makes for whoever knows
 * their usual one, and how it sits on people who wear it already.
 */
@Component({
  selector: 'product-how-it-fits-widget',
  imports: [CellPipe, Frame, Scale, TextPipe],
  templateUrl: './how-it-fits-widget.html',
  styleUrl: './how-it-fits-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class HowItFitsWidget {
  private readonly texts = inject(Texts);
  private readonly my = inject(MySizes);
  protected readonly options = HOW_IT_FITS.read(injectWidget().options);
  protected readonly listing = injectListing(
    this.options.whenEmpty,
    () => this.place() >= 0 || this.people().lines.length > 0,
  );

  protected readonly levels = this.options.words.map(({ name }) =>
    this.texts.text(name),
  );
  /** Where its word stands among all of them, or -1. */
  protected readonly place = computed(() => {
    const said = this.listing.texts(this.options.fit)[0]?.toLowerCase();
    return this.options.words.findIndex(
      ({ name }) => name.toLowerCase() === said,
    );
  });
  protected readonly people = computed(() =>
    this.listing.lines(this.options.people),
  );

  protected readonly advice = computed(() => {
    const word = this.options.words[this.place()];
    if (!word) return undefined;
    const theirs = this.usual();
    if (theirs) {
      const size = theirs.takes?.name;
      return size === undefined
        ? this.texts.text('In your size, this one won’t fit')
        : size === theirs.name
          ? this.texts.text('Take your usual size, {size}', { size })
          : this.texts.text('Take {size} instead of your usual {usual}', {
              size,
              usual: theirs.name,
            });
    }
    if (word.takes === 0) return this.texts.text('Take your usual size');
    return word.takes > 0
      ? this.texts.text('Take a larger size than usual')
      : this.texts.text('Take a smaller size than usual');
  });
  private readonly usual = computed(() => {
    const { field } = this.options;
    const chart = chartOf(
      this.listing.field(field),
      this.listing.values()[field],
    );
    const type = this.listing.listing()?.type;
    const mine = chart && type ? this.my.sizeOf(type, chart) : undefined;
    return (
      chart &&
      mine && {
        name: mine.name,
        takes: sizeAfter(
          chart,
          mine.name,
          this.options.words[this.place()]?.takes ?? 0,
        ),
      }
    );
  });
}
