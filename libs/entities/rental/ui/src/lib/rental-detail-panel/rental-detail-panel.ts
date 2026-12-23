import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Rental } from '@marketplace/entities/rental/model';

import { RentalTitlePipe } from '../rental-title-pipe';

/** Everything about one rental beside a list, in groups that fold. */
@Component({
  selector: 'entity-rental-detail-panel',
  imports: [DatePipe, MoneyPipe, RentalTitlePipe, TextPipe],
  templateUrl: './rental-detail-panel.html',
  styleUrl: './rental-detail-panel.scss',
})
export class RentalDetailPanel {
  readonly rental = input.required<Rental>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.rental().id);
    this.copied.set(true);
  }
}
