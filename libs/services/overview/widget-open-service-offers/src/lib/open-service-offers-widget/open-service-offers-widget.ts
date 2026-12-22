import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { List, ListItem } from '@marketplace/design-system/list';
import {
  OverviewStore,
  daysLeft,
  sortOffers,
} from '@marketplace/services/overview/data-access';
import { OfferLine } from '@marketplace/services/overview/ui';
import {
  OpenServiceOffersOptions,
  readOpenServiceOffersOptions,
} from '../open-service-offers-options';

/** Offers somebody has to answer, the one that runs out first on top. Nothing, when there are none. */
@Component({
  selector: 'services-open-service-offers-widget',
  imports: [List, ListItem, MarketLink, OfferLine, TextPipe],
  template: `
    @if (waiting(); as waiting) {
      @if (!label) {
        <h2>{{ options.title | text }}</h2>
      }
      <ds-list>
        @for (one of waiting.first; track one.offer.id) {
          <ds-list-item>
            <services-offer-line
              [offer]="one.offer"
              [daysLeft]="one.daysLeft"
            />
          </ds-list-item>
        }
      </ds-list>
      <a coreMarketLink="services/overview/my-services">
        @if (waiting.more) {
          {{ 'And {count} more' | text: { count: waiting.more } }}
        } @else {
          {{ 'All my services' | text }}
        }
      </a>
    }
  `,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 3);
    }
  `,
})
export class OpenServiceOffersWidget {
  private readonly widget = injectWidget<OpenServiceOffersOptions>();
  private readonly now = new Date();
  private readonly offers = inject(OverviewStore).offers();
  protected readonly label = this.widget.label;
  protected readonly options = readOpenServiceOffersOptions(
    this.widget.options,
  );

  protected readonly waiting = computed(() => {
    // Without them the page is still fine, so a failure shows nothing.
    const page = this.offers.hasValue() ? this.offers.value() : undefined;
    const { toAnswer } = sortOffers(page?.items ?? [], this.now);
    if (!toAnswer.length) return undefined;
    const first = toAnswer.slice(0, this.options.count);
    return {
      first: first.map((offer) => ({
        offer,
        daysLeft: daysLeft(offer, this.now),
      })),
      more: toAnswer.length - first.length,
    };
  });
}
