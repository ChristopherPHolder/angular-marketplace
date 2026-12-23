import { Component, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { DeliveryArea } from '@marketplace/entities/delivery-area/model';

import { DeliveryAreaTitlePipe } from '../delivery-area-title-pipe';

/** Everything about one delivery area beside a list, in groups that fold. */
@Component({
  selector: 'entity-delivery-area-detail-panel',
  imports: [DeliveryAreaTitlePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './delivery-area-detail-panel.html',
  styleUrl: './delivery-area-detail-panel.scss',
})
export class DeliveryAreaDetailPanel {
  readonly deliveryArea = input.required<DeliveryArea>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.deliveryArea().id);
    this.copied.set(true);
  }
}
