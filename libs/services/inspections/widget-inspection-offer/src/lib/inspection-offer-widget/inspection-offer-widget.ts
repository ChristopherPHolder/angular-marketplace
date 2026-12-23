import { Component, computed, inject } from '@angular/core';
import {
  AmountPipe,
  DatePipe,
  TextPipe,
  TimePipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { InspectionStore } from '@marketplace/services/inspections/data-access';
import {
  inspectionPlan,
  visitDays,
  visitTimes,
} from '@marketplace/services/inspections/util';
import { toDay } from '@marketplace/toolkit/dates';
import {
  InspectionOfferOptions,
  readInspectionOfferOptions,
} from '../inspection-offer-options';

/** Says how soon somebody could have a look at the listing on this page. */
@Component({
  selector: 'services-inspection-offer-widget',
  imports: [AmountPipe, Button, DatePipe, MarketLink, TextPipe, TimePipe],
  template: `
    @if (listingId) {
      @if (!label) {
        <h2>{{ options.title | text }}</h2>
      }
      <p>
        {{
          'Somebody who knows what to look at goes there, before you pay.'
            | text
        }}
      </p>
      <ul>
        @for (part of plan.includes; track part) {
          <li>{{ part | text }}</li>
        }
      </ul>
      @if (first(); as first) {
        <p class="first">
          {{ 'The next free time' | text }}
          <strong>{{ first | date }}, {{ first | time }}</strong>
        </p>
      }
      <a
        dsButton
        variant="secondary"
        coreMarketLink="services/inspections"
        [marketLinkParams]="{ listing: listingId, plan: plan.id }"
      >
        @let price = plan.price | amount: 'money';
        {{ 'Book a visit for {price}' | text: { price } }}
      </a>
    }
  `,
  styleUrl: './inspection-offer-widget.scss',
  host: { '[hidden]': '!listingId' },
})
export class InspectionOfferWidget {
  private readonly widget = injectWidget<InspectionOfferOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readInspectionOfferOptions(this.widget.options);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly plan = inspectionPlan(this.options.plan);

  private readonly day = visitDays(toDay(new Date())).from;
  private readonly visits = inject(InspectionStore).visits(() =>
    this.listingId ? this.day : undefined,
  );
  /** Nothing when the day is full: the page shows the ones after it. */
  protected readonly first = computed(() => {
    if (!this.visits.hasValue()) return undefined;
    const [time] = visitTimes(this.day, this.plan.minutes, this.visits.value());
    return time && `${this.day}T${time}:00Z`;
  });
}
