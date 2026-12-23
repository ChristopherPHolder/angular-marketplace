import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Promotion } from '@marketplace/entities/promotion/model';

import { PromotionDetailPanel } from '../promotion-detail-panel/promotion-detail-panel';
import { PromotionPrintSheet } from '../promotion-print-sheet/promotion-print-sheet';
import { PromotionQuickEdit } from '../promotion-quick-edit/promotion-quick-edit';
import { PromotionActivity } from '../promotion-activity/promotion-activity';
import { PromotionFlow } from '../promotion-flow/promotion-flow';

/** More ways to look at one promotion. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-promotion-inspector',
  imports: [
    PromotionActivity,
    PromotionDetailPanel,
    PromotionFlow,
    PromotionPrintSheet,
    PromotionQuickEdit,
    TextPipe,
  ],
  templateUrl: './promotion-inspector.html',
  styleUrl: './promotion-inspector.scss',
})
export class PromotionInspector {
  readonly promotion = input.required<Promotion>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Promotion>>();

  protected readonly way = signal('');
}
