import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Venue } from '@marketplace/entities/venue/model';

import { VenueDetailPanel } from '../venue-detail-panel/venue-detail-panel';
import { VenuePrintSheet } from '../venue-print-sheet/venue-print-sheet';
import { VenueQuickEdit } from '../venue-quick-edit/venue-quick-edit';
import { VenueActivity } from '../venue-activity/venue-activity';
import { VenueFlow } from '../venue-flow/venue-flow';

/** More ways to look at one hall. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-venue-inspector',
  imports: [
    TextPipe,
    VenueActivity,
    VenueDetailPanel,
    VenueFlow,
    VenuePrintSheet,
    VenueQuickEdit,
  ],
  templateUrl: './venue-inspector.html',
  styleUrl: './venue-inspector.scss',
})
export class VenueInspector {
  readonly venue = input.required<Venue>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Venue>>();

  protected readonly way = signal('');
}
