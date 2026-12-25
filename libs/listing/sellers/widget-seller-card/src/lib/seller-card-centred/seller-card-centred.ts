import { Component, input } from '@angular/core';
import { TextPipe, TimeSincePipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Icon } from '@marketplace/design-system/icon';
import { Seller } from '@marketplace/entities/seller/model';
import { SellerTitlePipe } from '@marketplace/entities/seller/ui';

/** For the top of their own page: a large round logo, the name, and since when they are here. */
@Component({
  selector: 'listing-seller-card-centred',
  imports: [Avatar, Icon, MarketLink, SellerTitlePipe, TextPipe, TimeSincePipe],
  template: `<article [class.overlap]="overlap()">
    <ds-avatar
      [name]="seller() | sellerTitle"
      [image]="seller().logo?.src ?? ''"
    />
    @if (isTheirPage()) {
      <h1>{{ seller() | sellerTitle }}</h1>
    } @else {
      <h2>
        <a [coreMarketLink]="'listing/sellers/' + seller().id">{{
          seller() | sellerTitle
        }}</a>
      </h2>
    }
    <p>
      <ds-icon name="user" [size]="18" />
      {{
        'Member for {time}' | text: { time: (seller().joinedAt | timeSince) }
      }}
    </p>
    @if (seller().about; as about) {
      <p class="about">{{ about }}</p>
    }
  </article>`,
  styles: `
    article {
      --logo: clamp(7.5rem, 30cqi, 12rem);

      display: grid;
      justify-items: center;
      gap: calc(var(--space) * 4);
      text-align: center;
    }
    ds-avatar {
      --size: var(--logo);
    }
    .overlap ds-avatar {
      margin-block-start: calc(var(--logo) * -0.75);
    }
    h1,
    h2 {
      margin: 0;
      font: 700 clamp(1.75rem, 5cqi, 2.25rem) / 1.15 var(--font-heading);
      letter-spacing: var(--heading-tracking, normal);
      overflow-wrap: anywhere;
    }
    a {
      color: inherit;
      text-decoration: none;
    }
    p {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
      margin: 0;
      color: var(--color-text-muted);
    }
    .about {
      display: block;
      max-inline-size: 60ch;
      line-height: 1.6;
      white-space: pre-line;
    }
  `,
})
export class SellerCardCentred {
  readonly seller = input.required<Seller>();
  /** Whether the page is about them, so that their name is its title. */
  readonly isTheirPage = input(false);
  readonly overlap = input(false);
}
