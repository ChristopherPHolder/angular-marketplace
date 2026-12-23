import {
  Component,
  booleanAttribute,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Link } from '@marketplace/design-system/link';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingPicture } from '@marketplace/entities/listing/ui';
import { MarketScale } from '@marketplace/selling/repricing/ui';
import { MarketPrice, NewPrice } from '@marketplace/selling/repricing/util';

/** Why we think that something should cost more or less. They can take our price or write their own. */
@Component({
  selector: 'selling-suggestion-item',
  imports: [
    Button,
    FormField,
    Input,
    Link,
    ListingPicture,
    MarketLink,
    MarketScale,
    MoneyPipe,
    TextPipe,
  ],
  template: `@let shown = listing();
    @let next = suggestion();
    <entity-listing-picture plain ratio="1" [listing]="shown" />
    <div class="about">
      <h2>
        <a dsLink [coreMarketLink]="'listing/details/' + shown.id">{{
          shown.title
        }}</a>
      </h2>
      <p>{{ next.reason.text | text: next.reason.values }}</p>
      <selling-market-scale
        [market]="market()"
        [now]="shown.price.amount"
        [next]="next.amount"
        [currency]="shown.price.currency"
      />
    </div>
    <form (submit)="take($event)">
      <p class="prices">
        <s>{{ shown.price | money }}</s>
        <strong>{{
          { amount: +written() || 0, currency: shown.price.currency } | money
        }}</strong>
      </p>
      <ds-form-field [label]="'New price' | text" [note]="shown.price.currency">
        <input
          dsInput
          type="number"
          inputmode="decimal"
          min="0.01"
          step="any"
          [required]="true"
          [(value)]="written"
        />
      </ds-form-field>
      <div class="do">
        <button
          dsButton
          type="submit"
          [loading]="busy()"
          [attr.aria-label]="
            'Change the price of {item}' | text: { item: shown.title }
          "
        >
          {{ 'Change the price' | text }}
        </button>
        <button
          dsButton
          variant="ghost"
          type="button"
          [attr.aria-label]="
            'Leave the price of {item}' | text: { item: shown.title }
          "
          (click)="left.emit()"
        >
          {{ 'Leave it' | text }}
        </button>
      </div>
    </form>`,
  styleUrl: './suggestion-item.scss',
})
export class SuggestionItem {
  readonly listing = input.required<Listing>();
  readonly suggestion = input.required<NewPrice>();
  readonly market = input.required<MarketPrice>();
  readonly busy = input(false, { transform: booleanAttribute });
  readonly taken = output<number>();
  readonly left = output();

  protected readonly written = linkedSignal(
    () => `${this.suggestion().amount}`,
  );

  protected take(event: Event): void {
    event.preventDefault();
    const amount = Number(this.written());
    if (amount > 0 && !this.busy()) this.taken.emit(amount);
  }
}
