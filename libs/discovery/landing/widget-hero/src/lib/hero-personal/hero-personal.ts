import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingMinimalCard } from '@marketplace/entities/listing/ui';
import { HeroOptions } from '../hero-options';

/** Greets people who are signed in, and shows what is new since yesterday. */
@Component({
  selector: 'discovery-hero-personal',
  imports: [Button, ListingMinimalCard, MarketLink, TextPipe],
  template: `<h2>
      {{
        (person() ? 'Good to see you, {name}' : options().title)
          | text: { name: person() }
      }}
    </h2>
    <div class="line">
      <p>{{ options().text | text }}</p>
      <a dsButton [coreMarketLink]="options().path">{{
        options().link | text
      }}</a>
    </div>
    <ul>
      @for (listing of listings(); track listing.id) {
        <li>
          <entity-listing-minimal-card
            [listing]="listing"
            [link]="'listing/details/' + listing.id"
          />
        </li>
      }
    </ul>`,
  styles: `
    h2 {
      margin: 0;
      font: 700 clamp(1.875rem, 6cqi, 3.5rem) / 1.1 var(--font-heading);
      text-wrap: balance;
    }
    p {
      max-inline-size: 44ch;
      margin: calc(var(--space) * 4) 0 calc(var(--space) * 6);
      font-size: 1.125rem;
    }
    h2 {
      font-size: clamp(1.75rem, 4cqi, 2.5rem);
    }
    .line {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: calc(var(--space) * 4);
      margin-block: calc(var(--space) * 3) calc(var(--space) * 6);
    }
    .line p {
      margin: 0;
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: calc(var(--space) * 4);
    }
    @container (width >= 48rem) {
      ul {
        grid-template-columns: repeat(4, minmax(0, 1fr));
      }
    }
  `,
})
export class HeroPersonal {
  readonly options = input.required<HeroOptions>();
  readonly listings = input.required<readonly Listing[]>();
  readonly person = input.required<string>();
}
