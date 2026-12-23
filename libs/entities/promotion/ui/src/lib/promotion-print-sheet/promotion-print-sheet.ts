import { Component, input } from '@angular/core';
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

import { PromotionLabel } from '../promotion-label/promotion-label';
import { PromotionTitlePipe } from '../promotion-title-pipe';

/** One promotion on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-promotion-print-sheet',
  imports: [
    DatePipe,
    MoneyPipe,
    NumberPipe,
    PromotionLabel,
    PromotionTitlePipe,
    TextPipe,
  ],
  templateUrl: './promotion-print-sheet.html',
  styleUrl: './promotion-print-sheet.scss',
})
export class PromotionPrintSheet {
  readonly promotion = input.required<Promotion>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly PROMOTION_KIND_OPTIONS = PROMOTION_KIND_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
