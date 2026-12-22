import {
  Component,
  computed,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { SearchField } from '@marketplace/design-system/search-field';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingPicture } from '@marketplace/entities/listing/ui';

/**
 * A seller's own listings to choose from, for a promotion, a pricing rule or
 * the top of a shopfront. It shows what it gets, and `searched` asks for others.
 * What was chosen stays chosen while somebody looks for more.
 */
@Component({
  selector: 'selling-listing-choice',
  imports: [Button, Checkbox, ListingPicture, MoneyPipe, SearchField, TextPipe],
  templateUrl: './listing-choice.html',
  styleUrl: './listing-choice.scss',
})
export class ListingChoice {
  readonly listings = input.required<readonly Listing[]>();
  /** Ids, in the order somebody chose them. */
  readonly chosen = model<readonly string[]>([]);
  /** No more than these, such as the places at the top of a shopfront. */
  readonly most = input<number>();
  readonly searched = output<string>();

  protected readonly text = signal('');
  protected readonly isFull = computed(
    () => this.chosen().length >= (this.most() ?? Infinity),
  );
  protected readonly entries = computed(() =>
    this.listings().map((listing) => {
      const isChosen = this.chosen().includes(listing.id);
      return { listing, isChosen, isOff: !isChosen && this.isFull() };
    }),
  );

  protected search(text: string): void {
    this.text.set(text);
    this.searched.emit(text);
  }

  protected toggle(id: string, isChosen: boolean): void {
    this.chosen.update((ids) =>
      isChosen
        ? [...ids.filter((one) => one !== id), id]
        : ids.filter((one) => one !== id),
    );
  }
}
