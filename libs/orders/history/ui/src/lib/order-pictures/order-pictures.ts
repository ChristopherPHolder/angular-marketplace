import { Component, computed, input, numberAttribute } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';
import { OrderLine } from '@marketplace/entities/order/model';

/** What is in an order at a glance: a few pictures, and how many more there are. */
@Component({
  selector: 'orders-order-pictures',
  imports: [Icon, Image, TextPipe],
  template: `<ul>
    @for (line of shown(); track $index) {
      <li [class.none]="!line.picture">
        @if (line.picture; as picture) {
          <ds-image ratio="1" [src]="picture.src" [alt]="line.listingName" />
        } @else {
          <ds-icon name="image" [label]="line.listingName" />
        }
        @if (line.quantity > 1) {
          <span class="times">{{ line.quantity }}×</span>
        }
      </li>
    }
    @if (more(); as count) {
      <li class="none">
        <span aria-hidden="true">+{{ count }}</span>
        <span class="hidden">{{ '{count} more' | text: { count } }}</span>
      </li>
    }
  </ul>`,
  styleUrl: './order-pictures.scss',
})
export class OrderPictures {
  readonly lines = input.required<readonly OrderLine[]>();
  readonly limit = input(4, { transform: numberAttribute });

  /** One place is for “+2”, unless exactly one would be left out. */
  protected readonly shown = computed(() =>
    this.lines().length > this.limit()
      ? this.lines().slice(0, this.limit() - 1)
      : this.lines(),
  );
  protected readonly more = computed(
    () => this.lines().length - this.shown().length,
  );
}
