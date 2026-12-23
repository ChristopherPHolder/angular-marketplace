import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Requisition } from '@marketplace/entities/requisition/model';

import { RequisitionTitlePipe } from '../requisition-title-pipe';

/** Everything about one requisition beside a list, in groups that fold. */
@Component({
  selector: 'entity-requisition-detail-panel',
  imports: [DatePipe, MoneyPipe, NumberPipe, RequisitionTitlePipe, TextPipe],
  templateUrl: './requisition-detail-panel.html',
  styleUrl: './requisition-detail-panel.scss',
})
export class RequisitionDetailPanel {
  readonly requisition = input.required<Requisition>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.requisition().id);
    this.copied.set(true);
  }
}
