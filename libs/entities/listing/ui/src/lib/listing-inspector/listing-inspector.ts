import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Listing } from '@marketplace/entities/listing/model';

import { ListingDetailPanel } from '../listing-detail-panel/listing-detail-panel';
import { ListingPrintSheet } from '../listing-print-sheet/listing-print-sheet';
import { ListingQuickEdit } from '../listing-quick-edit/listing-quick-edit';
import { ListingActivity } from '../listing-activity/listing-activity';
import { ListingFlow } from '../listing-flow/listing-flow';

/** More ways to look at one listing. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-listing-inspector',
  imports: [
    ListingActivity,
    ListingDetailPanel,
    ListingFlow,
    ListingPrintSheet,
    ListingQuickEdit,
    TextPipe,
  ],
  templateUrl: './listing-inspector.html',
  styleUrl: './listing-inspector.scss',
})
export class ListingInspector {
  readonly listing = input.required<Listing>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Listing>>();

  protected readonly way = signal('');
}
