import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { ChoicePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CLAIM_WISH_OPTIONS } from '@marketplace/entities/claim/model';
import { ClaimTitlePipe } from '@marketplace/entities/claim/ui';
import { Due } from '@marketplace/selling/parts/ui';
import { ReturnsReceivedStore } from '@marketplace/selling/returns-received/data-access';
import { claimStatusesOf } from '@marketplace/selling/returns-received/util';
import {
  OpenReturnsOptions,
  readOpenReturnsOptions,
} from '../open-returns-options';

/** What a buyer waits for an answer to, before we decide instead of the seller. */
@Component({
  selector: 'selling-open-returns-widget',
  imports: [
    ChoicePipe,
    ClaimTitlePipe,
    Due,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    TextPipe,
  ],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    @if (claims.hasValue()) {
      @if (items().length) {
        <dl>
          @for (claim of items(); track claim.id) {
            <div>
              <dt>
                <a
                  dsLink
                  [coreMarketLink]="
                    'selling/returns-received/return-decision/' + claim.id
                  "
                  >{{ claim | claimTitle }}</a
                >
              </dt>
              <dd>
                {{ claim.openedByName }}: {{ claim.wish | choice: wishes }}
              </dd>
              <dd><selling-due [at]="claim.answerBy" /></dd>
            </div>
          }
        </dl>
        @if (claims.value().total > items().length) {
          <a dsLink coreMarketLink="selling/returns-received">{{
            'See all {count}' | text: { count: claims.value().total }
          }}</a>
        }
      } @else {
        <ds-empty-state [heading]="'Everybody is happy' | text" [level]="3" />
      }
    } @else if (claims.error()) {
      <core-error-message
        message="We couldn’t load the returns"
        (retry)="claims.reload()"
      />
    } @else {
      <ds-loading-state like="list" [label]="'Loading' | text" />
    }`,
  styles: `
    :host {
      display: block;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 3);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    dl {
      margin: 0 0 calc(var(--space) * 3);
    }
    dl div {
      padding-block: calc(var(--space) * 3);
      border-block-end: 1px solid var(--color-border);
    }
    dd {
      margin: var(--space) 0 0;
      color: var(--color-text-muted);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && claims.hasValue() && !items().length`,
  },
})
export class OpenReturnsWidget {
  private readonly widget = injectWidget<OpenReturnsOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readOpenReturnsOptions(this.widget.options);
  protected readonly wishes = CLAIM_WISH_OPTIONS;

  protected readonly claims = inject(ReturnsReceivedStore).list(() => ({
    sort: 'answerBy',
    filters: { status: claimStatusesOf('answer') ?? '' },
    pageSize: this.options.most,
  }));
  protected readonly items = computed(() =>
    this.claims.hasValue() ? this.claims.value().items : [],
  );
}
