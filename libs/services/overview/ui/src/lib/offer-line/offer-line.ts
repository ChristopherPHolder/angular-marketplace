import { Component, computed, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon, IconName } from '@marketplace/design-system/icon';
import { Quote, QuoteKind } from '@marketplace/entities/quote/model';

const ICONS: Readonly<Record<QuoteKind, IconName>> = {
  loan: 'wallet',
  insurance: 'shield',
  transport: 'truck',
  inspection: 'eye',
  valuation: 'chart',
  paperwork: 'file',
};
/** From here on it is time to answer. */
const SOON = 3;

/** One offer in a list: from whom, for what, how much, and how long it holds. */
@Component({
  selector: 'services-offer-line',
  imports: [Badge, CardLink, Icon, MarketLink, MoneyPipe, TextPipe],
  template: `
    <ds-icon [name]="icon()" [size]="24" />
    <div class="names">
      <a
        dsCardLink
        [coreMarketLink]="'services/overview/service-offer/' + offer().id"
        >{{ offer().title }}</a
      >
      <span>
        {{ offer().provider }}
        @if (offer().listingName; as listing) {
          · {{ listing }}
        }
      </span>
    </div>
    <div class="price">
      @if (offer().monthly; as monthly) {
        <strong>{{ monthly | money }}</strong>
        <span>{{ 'a month' | text }}</span>
      } @else {
        <strong>{{ offer().total | money }}</strong>
      }
    </div>
    @if (left(); as left) {
      <ds-badge [tone]="left.isSoon ? 'warning' : 'neutral'" size="small">{{
        left.text | text: { days: left.days }
      }}</ds-badge>
    }
  `,
  styleUrl: './offer-line.scss',
})
export class OfferLine {
  readonly offer = input.required<Quote>();
  /** How many days somebody has to answer. Leave it out when there is nothing to answer. */
  readonly daysLeft = input<number>();

  protected readonly icon = computed(
    () => ICONS[this.offer().kind] ?? 'receipt',
  );
  protected readonly left = computed(() => {
    const days = this.daysLeft();
    if (days === undefined) return undefined;
    const text =
      days === 0
        ? 'Only today'
        : days === 1
          ? 'Until tomorrow'
          : 'Another {days} days';
    return { days, text, isSoon: days <= SOON };
  });
}
