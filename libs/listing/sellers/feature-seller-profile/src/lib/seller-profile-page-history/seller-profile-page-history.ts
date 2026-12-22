import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Timeline, TimelineItem } from '@marketplace/design-system/timeline';
import { Seller } from '@marketplace/entities/seller/model';

/** Everything about a seller that has a date. */
const momentsOf = (
  seller: Seller,
): readonly { readonly label: string; readonly at: string | undefined }[] => [
  { label: 'Here since', at: seller.joinedAt },
];

/** When things happened, and when they will. The next one stands out. */
@Component({
  selector: 'listing-seller-profile-page-history',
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
export class SellerProfilePageHistory {
  readonly seller = input.required<Seller>();

  protected readonly moments = computed(() => {
    const now = Date.now();
    const known = momentsOf(this.seller())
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
