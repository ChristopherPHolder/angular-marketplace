import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '../market-link/market-link';

/** A page of this market to go on with. */
export interface PageLink {
  /** Such as `purchase/offers`. */
  readonly path: string;
  readonly label: string;
  /** What it is good for, in one sentence. */
  readonly hint?: string;
}

/** Where to go from here. Texts are in English and go through the market's texts. */
@Component({
  selector: 'core-page-links',
  imports: [MarketLink, TextPipe],
  template: `<nav [attr.aria-label]="'More about this' | text">
    @for (link of links(); track link.path) {
      <a [coreMarketLink]="link.path">
        <strong>{{ link.label | text }}</strong>
        @if (link.hint; as hint) {
          <span>{{ hint | text }}</span>
        }
      </a>
    }
  </nav>`,
  styleUrl: './page-links.scss',
})
export class PageLinks {
  readonly links = input.required<readonly PageLink[]>();
}
