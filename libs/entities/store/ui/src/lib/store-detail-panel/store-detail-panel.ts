import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Store } from '@marketplace/entities/store/model';

import { StoreTitlePipe } from '../store-title-pipe';

/** Everything about one store beside a list, in groups that fold. */
@Component({
  selector: 'entity-store-detail-panel',
  imports: [DatePipe, NumberPipe, StoreTitlePipe, TextPipe],
  templateUrl: './store-detail-panel.html',
  styleUrl: './store-detail-panel.scss',
})
export class StoreDetailPanel {
  readonly store = input.required<Store>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.store().id);
    this.copied.set(true);
  }
}
