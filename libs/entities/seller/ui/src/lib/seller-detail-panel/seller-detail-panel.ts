import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SELLER_KIND_OPTIONS,
  Seller,
} from '@marketplace/entities/seller/model';

import { SellerTitlePipe } from '../seller-title-pipe';

/** Everything about one seller beside a list, in groups that fold. */
@Component({
  selector: 'entity-seller-detail-panel',
  imports: [DatePipe, NumberPipe, SellerTitlePipe, TextPipe],
  templateUrl: './seller-detail-panel.html',
  styleUrl: './seller-detail-panel.scss',
})
export class SellerDetailPanel {
  readonly seller = input.required<Seller>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SELLER_KIND_OPTIONS = SELLER_KIND_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.seller().id);
    this.copied.set(true);
  }
}
