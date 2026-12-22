import { Component, computed, inject } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  MyUnits,
  injectListing,
} from '@marketplace/product/basics/data-access';
import { Frame } from '@marketplace/product/basics/ui';
import { Compared, compare } from '../compared';
import { HEADLINE_NUMBER } from '../headline-number-options';

/** The few numbers people come for, large, and how others do. */
@Component({
  selector: 'product-headline-number-widget',
  imports: [AmountPipe, Frame, TextPipe],
  templateUrl: './headline-number-widget.html',
  styleUrl: './headline-number-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class HeadlineNumberWidget {
  private readonly texts = inject(Texts);
  private readonly units = inject(MyUnits);
  protected readonly options = HEADLINE_NUMBER.read(injectWidget().options);
  protected readonly listing = injectListing(
    this.options.whenEmpty,
    () => this.numbers().length > 0,
  );

  protected readonly numbers = computed(() =>
    this.options.numbers.flatMap(({ field, name, usual, better }) => {
      const amount = this.listing.amount(field);
      if (!amount) return [];
      const compared = compare(amount.value, usual, better);
      // The bars start at none and leave a bit of room.
      const most = Math.max(amount.value, usual) * 1.1;
      return [
        {
          field,
          name: name || (this.listing.field(field)?.label ?? ''),
          amount: this.units.convert(amount),
          compared: compared && {
            ...compared,
            words: this.say(compared),
            share: (amount.value / most) * 100,
            usualShare: (usual / most) * 100,
            usual: this.units.convert({ ...amount, value: usual }),
          },
        },
      ];
    }),
  );

  private say({ percent, direction }: Compared): string {
    if (direction === 'same') return this.texts.text('About as usual');
    const values = { percent: this.texts.amount(percent, '%') };
    return direction === 'more'
      ? this.texts.text('{percent} more than usual', values)
      : this.texts.text('{percent} less than usual', values);
  }
}
