import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { VenueEvent } from '@marketplace/entities/venue-event/model';

import { VenueEventDetailPanel } from '../venue-event-detail-panel/venue-event-detail-panel';
import { VenueEventPrintSheet } from '../venue-event-print-sheet/venue-event-print-sheet';
import { VenueEventQuickEdit } from '../venue-event-quick-edit/venue-event-quick-edit';
import { VenueEventActivity } from '../venue-event-activity/venue-event-activity';
import { VenueEventFlow } from '../venue-event-flow/venue-event-flow';

/** More ways to look at one event. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-venue-event-inspector',
  imports: [
    TextPipe,
    VenueEventActivity,
    VenueEventDetailPanel,
    VenueEventFlow,
    VenueEventPrintSheet,
    VenueEventQuickEdit,
  ],
  templateUrl: './venue-event-inspector.html',
  styleUrl: './venue-event-inspector.scss',
})
export class VenueEventInspector {
  readonly venueEvent = input.required<VenueEvent>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<VenueEvent>>();

  protected readonly way = signal('');
}
