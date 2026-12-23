import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { AbuseReport } from '@marketplace/entities/abuse-report/model';
import { AbuseReportTitlePipe } from '@marketplace/entities/abuse-report/ui';

/** Tells one of the reports from the others, and what it says. */
@Component({
  selector: 'insurance-suspicious-claims-page-item',
  imports: [AbuseReportTitlePipe, Icon, Link, MarketLink],
  template: `<span class="mark"><ds-icon name="flag" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'insurance/fraud-screening/suspicion-file/' + abuseReport().id
        "
        >{{ abuseReport() | abuseReportTitle }}</a
      >
      <small>
        @if (abuseReport().listingId) {
          <a
            dsLink
            [coreMarketLink]="'listing/details/' + abuseReport().listingId"
            >{{ abuseReport().listingName }}</a
          >
        }
        @if (abuseReport().reportedUserId) {
          <span>{{ abuseReport().reportedUserName }}</span>
        }
      </small>
      <p>{{ abuseReport().description }}</p>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    small a {
      color: inherit;
    }
    p {
      display: -webkit-box;
      max-inline-size: 60ch;
      margin: var(--space) 0 0;
      overflow: hidden;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
    }
  `,
})
export class SuspiciousClaimsPageItem {
  readonly abuseReport = input.required<AbuseReport>();
}
