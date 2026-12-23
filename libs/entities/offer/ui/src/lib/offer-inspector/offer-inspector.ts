import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Offer } from '@marketplace/entities/offer/model';

import { OfferDetailPanel } from '../offer-detail-panel/offer-detail-panel';
import { OfferPrintSheet } from '../offer-print-sheet/offer-print-sheet';
import { OfferQuickEdit } from '../offer-quick-edit/offer-quick-edit';
import { OfferActivity } from '../offer-activity/offer-activity';
import { OfferFlow } from '../offer-flow/offer-flow';

/** More ways to look at one offer. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-offer-inspector',
  imports: [
    OfferActivity,
    OfferDetailPanel,
    OfferFlow,
    OfferPrintSheet,
    OfferQuickEdit,
    TextPipe,
  ],
  templateUrl: './offer-inspector.html',
  styleUrl: './offer-inspector.scss',
})
export class OfferInspector {
  readonly offer = input.required<Offer>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Offer>>();

  protected readonly way = signal('');
}
