import { Component, computed, input, output } from '@angular/core';
import { formatMoney } from '@marketplace/shared/util';

@Component({
  selector: 'horses-horse-card',
  templateUrl: './horse-card.html',
  styleUrl: './horse-card.scss',
})
export class HorseCard {
  readonly name = input.required<string>();
  readonly heightCm = input.required<number>();
  readonly price = input.required<number>();
  readonly buy = output<void>();

  protected readonly formattedPrice = computed(() => formatMoney(this.price()));
}
