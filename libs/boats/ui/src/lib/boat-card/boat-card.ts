import { Component, computed, input, output } from '@angular/core';
import { formatMoney } from '@marketplace/shared/util';

@Component({
  selector: 'boats-boat-card',
  templateUrl: './boat-card.html',
  styleUrl: './boat-card.scss',
})
export class BoatCard {
  readonly name = input.required<string>();
  readonly lengthFt = input.required<number>();
  readonly price = input.required<number>();
  readonly buy = output<void>();

  protected readonly formattedPrice = computed(() => formatMoney(this.price()));
}
