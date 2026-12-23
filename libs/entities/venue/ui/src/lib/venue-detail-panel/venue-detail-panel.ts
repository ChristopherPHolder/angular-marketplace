import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { VENUE_KIND_OPTIONS, Venue } from '@marketplace/entities/venue/model';

import { VenueTitlePipe } from '../venue-title-pipe';

/** Everything about one hall beside a list, in groups that fold. */
@Component({
  selector: 'entity-venue-detail-panel',
  imports: [DatePipe, NumberPipe, TextPipe, VenueTitlePipe],
  templateUrl: './venue-detail-panel.html',
  styleUrl: './venue-detail-panel.scss',
})
export class VenueDetailPanel {
  readonly venue = input.required<Venue>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly VENUE_KIND_OPTIONS = VENUE_KIND_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.venue().id);
    this.copied.set(true);
  }
}
