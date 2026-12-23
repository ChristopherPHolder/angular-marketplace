import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { RateCard } from '@marketplace/entities/rate-card/model';

import { RateCardDetailPanel } from '../rate-card-detail-panel/rate-card-detail-panel';
import { RateCardPrintSheet } from '../rate-card-print-sheet/rate-card-print-sheet';
import { RateCardQuickEdit } from '../rate-card-quick-edit/rate-card-quick-edit';
import { RateCardActivity } from '../rate-card-activity/rate-card-activity';
import { RateCardFlow } from '../rate-card-flow/rate-card-flow';

/** More ways to look at one rate card. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-rate-card-inspector',
  imports: [
    RateCardActivity,
    RateCardDetailPanel,
    RateCardFlow,
    RateCardPrintSheet,
    RateCardQuickEdit,
    TextPipe,
  ],
  templateUrl: './rate-card-inspector.html',
  styleUrl: './rate-card-inspector.scss',
})
export class RateCardInspector {
  readonly rateCard = input.required<RateCard>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<RateCard>>();

  protected readonly way = signal('');
}
