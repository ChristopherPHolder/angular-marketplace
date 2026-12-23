import {
  Component,
  computed,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';
import { DragList } from '@marketplace/design-system/drag-list';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingChoice } from '@marketplace/selling/parts/ui';
import { MOST_IN_WINDOW } from '@marketplace/selling/shopfront/util';

/** What everybody sees first in a shop: which things, and in which order. */
@Component({
  selector: 'selling-shop-window',
  imports: [Button, DragList, ListingChoice, TextPipe],
  template: `@if (chosen().length) {
      <ds-drag-list
        [label]="'In the window' | text"
        [items]="chosen()"
        (itemsChange)="put($event)"
        [handleLabel]="handleOf"
        [placeText]="placeOf"
        ><ng-template let-one>
          <span class="entry">
            <span>{{ one.title }}</span>
            <button
              dsButton
              variant="ghost"
              size="small"
              type="button"
              [attr.aria-label]="
                'Take out {listing}' | text: { listing: one.title }
              "
              (click)="takeOut(one.id)"
            >
              {{ 'Take out' | text }}
            </button>
          </span></ng-template
        ></ds-drag-list
      >
    }
    <selling-listing-choice
      [listings]="listings()"
      [(chosen)]="ids"
      [most]="most"
      (searched)="searched.emit($event)"
    />`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 5);
    }
    .entry {
      display: flex;
      flex: 1;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: calc(var(--space) * 2);
      min-inline-size: 0;
    }
  `,
})
export class ShopWindow {
  private readonly texts = inject(Texts);

  readonly listings = input.required<readonly Listing[]>();
  /** Those that stand in it, also when they aren't among the ones to choose from. */
  readonly featured = input<readonly Listing[]>([]);
  readonly ids = model.required<readonly string[]>();
  readonly searched = output<string>();

  protected readonly most = MOST_IN_WINDOW;
  protected readonly chosen = computed(() =>
    this.ids().flatMap(
      (id) =>
        [...this.featured(), ...this.listings()].find((one) => one.id === id) ??
        [],
    ),
  );
  protected readonly handleOf = ({ title }: Listing) =>
    this.texts.text('Move {name}', { name: title });
  protected readonly placeOf = (
    { title }: Listing,
    place: number,
    total: number,
  ) =>
    this.texts.text('{name}, {place} of {total}', {
      name: title,
      place,
      total,
    });

  protected put(listings: readonly Listing[]): void {
    this.ids.set(listings.map(({ id }) => id));
  }

  protected takeOut(id: string): void {
    this.ids.update((ids) => ids.filter((one) => one !== id));
  }
}
