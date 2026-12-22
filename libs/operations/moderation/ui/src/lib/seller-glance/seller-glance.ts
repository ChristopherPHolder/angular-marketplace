import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Link } from '@marketplace/design-system/link';
import { Listing } from '@marketplace/entities/listing/model';
import { Seller } from '@marketplace/entities/seller/model';

/** With fewer, everybody deserves a closer look. */
const KNOWN_FROM = 5;

/** Who wants to sell this, as far as it matters for a decision. */
@Component({
  selector: 'operations-seller-glance',
  imports: [Badge, DatePipe, Link, MarketLink, NumberPipe, TextPipe],
  template: `<p>
      <a
        dsLink
        [coreMarketLink]="'listing/sellers/seller-profile/' + seller().id"
        >{{ seller().name }}</a
      >
      @if (seller().verified) {
        <ds-badge tone="success">{{ 'Checked by us' | text }}</ds-badge>
      } @else {
        <ds-badge tone="warning">{{ 'Not checked yet' | text }}</ds-badge>
      }
      @if (isNew()) {
        <ds-badge tone="warning">{{ 'New here' | text }}</ds-badge>
      }
    </p>
    <dl>
      <div>
        <dt>{{ 'Here since' | text }}</dt>
        <dd>{{ seller().joinedAt | date }}</dd>
      </div>
      <div>
        <dt>{{ 'Sold' | text }}</dt>
        <dd>{{ seller().sales | number }}</dd>
      </div>
      <div>
        <dt>{{ 'Live now' | text }}</dt>
        <dd>{{ live() | number }}</dd>
      </div>
      <div>
        <dt>{{ 'Rejected before' | text }}</dt>
        <dd>{{ rejected() | number }}</dd>
      </div>
    </dl>`,
  styleUrl: './seller-glance.scss',
})
export class SellerGlance {
  readonly seller = input.required<Seller>();
  /** What else they have here. */
  readonly listings = input.required<readonly Listing[]>();

  private readonly theirs = computed(() =>
    this.listings().filter(({ sellerId }) => sellerId === this.seller().id),
  );
  protected readonly live = computed(
    () => this.theirs().filter(({ status }) => status === 'live').length,
  );
  protected readonly rejected = computed(
    () => this.theirs().filter(({ status }) => status === 'rejected').length,
  );
  protected readonly isNew = computed(() => this.seller().sales < KNOWN_FROM);
}
