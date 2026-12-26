import { Component, input, output } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';
import { Money } from '@marketplace/toolkit/money';
import { Delivery } from '@marketplace/purchase/bag/util';
import { CheckoutLine } from './checkout-line';

/** What somebody pays for, beside the steps. What is sold out by now says so. */
@Component({
  selector: 'purchase-checkout-lines',
  imports: [Button, Icon, Image, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './checkout-lines.html',
  styleUrl: './checkout-lines.scss',
})
export class CheckoutLines {
  readonly lines = input.required<readonly CheckoutLine[]>();
  /** All of it together, with the delivery. */
  readonly total = input<Money>();
  /** What each seller asks for sending it. Nothing, where nothing is sent. */
  readonly deliveries = input<readonly Delivery[]>();
  /** Nobody takes out what two people agreed on. */
  readonly isBag = input(true);
  /** Id of a line. */
  readonly removed = output<string>();
}
