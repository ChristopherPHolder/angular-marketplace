import { Component, computed, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Card } from '@marketplace/design-system/card';
import { Switch } from '@marketplace/design-system/switch';
import {
  KindChoice,
  NamedKind,
  NumberSetting,
} from '@marketplace/studio/markets/ui';
import { Way } from '@marketplace/studio/selling-rules/data-access';

const ABOUT: Readonly<Record<string, string>> = {
  'fixed-price': 'The price is the price. Whoever is first gets it.',
  offers: 'People say what they would pay, and the seller says yes or no.',
  auction: 'The highest bid wins when the time is over.',
  rental: 'People take it for a while and bring it back.',
  booking: 'People choose a day and a time.',
  contact: 'No price. People ask, and agree on it with the seller.',
};
const LEAST: Readonly<Record<string, string>> = {
  offers: 'The lowest offer',
  auction: 'The first bid',
};

/** One way of selling: on or off, for which kinds, and what it asks. */
@Component({
  selector: 'studio-way-card',
  imports: [Alert, Card, KindChoice, NumberSetting, Switch, TextPipe],
  templateUrl: './way-card.html',
  styleUrl: './way-card.scss',
})
export class WayCard {
  readonly way = input.required<Way>();
  readonly kinds = input.required<readonly NamedKind[]>();
  readonly isLast = input(false);
  readonly locked = input(false);
  readonly opened = output<boolean>();
  readonly changed = output<Way['rule']>();

  protected readonly about = computed(() => ABOUT[this.way().name] ?? '');
  protected readonly least = computed(() => LEAST[this.way().name]);
}
