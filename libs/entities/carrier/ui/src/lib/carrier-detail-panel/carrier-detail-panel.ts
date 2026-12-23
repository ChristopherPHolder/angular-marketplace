import { Component, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Carrier } from '@marketplace/entities/carrier/model';

import { CarrierTitlePipe } from '../carrier-title-pipe';

/** Everything about one carrier beside a list, in groups that fold. */
@Component({
  selector: 'entity-carrier-detail-panel',
  imports: [CarrierTitlePipe, NumberPipe, TextPipe],
  templateUrl: './carrier-detail-panel.html',
  styleUrl: './carrier-detail-panel.scss',
})
export class CarrierDetailPanel {
  readonly carrier = input.required<Carrier>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.carrier().id);
    this.copied.set(true);
  }
}
