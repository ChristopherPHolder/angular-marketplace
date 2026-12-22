import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Timeline, TimelineItem } from '@marketplace/design-system/timeline';
import { Listing } from '@marketplace/entities/listing/model';

/** Everything about a listing that has a date. */
const momentsOf = (
  listing: Listing,
): readonly { readonly label: string; readonly at: string | undefined }[] => [
  { label: 'Ends', at: listing.endsAt },
  { label: 'Published', at: listing.publishedAt },
];

/** When things happened, and when they will. The next one stands out. */
@Component({
  selector: 'listing-condition-report-page-history',
  imports: [DatePipe, TextPipe, Timeline, TimelineItem],
  template: `<h2>{{ 'What happened when' | text }}</h2>
    <ds-timeline [label]="'What happened when' | text">
      @for (moment of moments(); track moment.label) {
        <ds-timeline-item
          [heading]="moment.label | text"
          [time]="moment.at | date"
          [dateTime]="moment.at"
          [state]="moment.state"
        />
      }
    </ds-timeline>`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
  `,
})
export class ConditionReportPageHistory {
  readonly listing = input.required<Listing>();

  protected readonly moments = computed(() => {
    const now = Date.now();
    const known = momentsOf(this.listing())
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isPast: Date.parse(at) <= now }] : [],
      )
      .sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
    const next = known.find(({ isPast }) => !isPast);
    return known.map((moment) => ({
      ...moment,
      state: moment.isPast
        ? ('done' as const)
        : moment === next
          ? ('current' as const)
          : ('upcoming' as const),
    }));
  });
}
