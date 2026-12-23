import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  PROMOTION_KIND_OPTIONS,
  Promotion,
} from '@marketplace/entities/promotion/model';

import { PromotionTitlePipe } from '../promotion-title-pipe';

/** Everything about one promotion beside a list, in groups that fold. */
@Component({
  selector: 'entity-promotion-detail-panel',
  imports: [DatePipe, MoneyPipe, NumberPipe, PromotionTitlePipe, TextPipe],
  templateUrl: './promotion-detail-panel.html',
  styleUrl: './promotion-detail-panel.scss',
})
export class PromotionDetailPanel {
  readonly promotion = input.required<Promotion>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly PROMOTION_KIND_OPTIONS = PROMOTION_KIND_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.promotion().id);
    this.copied.set(true);
  }
}
