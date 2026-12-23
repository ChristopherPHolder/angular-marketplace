import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Consignment } from '@marketplace/entities/consignment/model';

import { ConsignmentTitlePipe } from '../consignment-title-pipe';

/** Everything about one consignment beside a list, in groups that fold. */
@Component({
  selector: 'entity-consignment-detail-panel',
  imports: [ConsignmentTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './consignment-detail-panel.html',
  styleUrl: './consignment-detail-panel.scss',
})
export class ConsignmentDetailPanel {
  readonly consignment = input.required<Consignment>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.consignment().id);
    this.copied.set(true);
  }
}
