import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageLayout, RecordHeading, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import {
  Quote,
  QuoteStatus,
  quoteTitle,
} from '@marketplace/entities/quote/model';
import {
  QuoteHighlight,
  QuoteInspector,
  QuoteLabel,
  QuoteTitlePipe,
} from '@marketplace/entities/quote/ui';
import { RequestsStore } from '@marketplace/product/requests/data-access';
import { RequestPageFacts } from '../request-page-facts/request-page-facts';
import { RequestPageStory } from '../request-page-story/request-page-story';

/** What was asked, what was offered, and until when it holds. */
@Component({
  selector: 'product-request-page',
  imports: [
    ActionsMenu,
    Alert,
    ListingCollection,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    QuoteHighlight,
    QuoteInspector,
    QuoteLabel,
    QuoteTitlePipe,
    RecordHeading,
    RequestPageFacts,
    RequestPageStory,
    Slot,
    TextPipe,
  ],
  templateUrl: './request-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class RequestPage {
  private readonly store = inject(RequestsStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly quote = this.store.one(this.id);
  private readonly around = this.store.listings(() => ({ pageSize: 4 }));
  protected readonly others = computed(() =>
    this.around.hasValue() ? this.around.value().items : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const quote = this.quote.hasValue() ? this.quote.value() : undefined;
    return [
      { label: 'Made', at: quote?.createdAt },
      { label: 'Valid until', at: quote?.validUntil },
    ];
  });
  protected readonly steps = computed(() =>
    this.quote.hasValue() ? this.store.steps(this.quote.value()) : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const quote = this.quote.hasValue() ? this.quote.value() : undefined;
      return {
        title: quote ? quoteTitle(quote) : 'Request',
        description: quote?.conditions,
      };
    });
  }

  protected async move(status: QuoteStatus): Promise<void> {
    const quote = this.quote.value();
    if (!quote) return;
    await this.moving.run(async () =>
      this.quote.set(await this.store.move(quote, status)),
    );
  }
  protected async save(changes: Partial<Quote>): Promise<void> {
    const quote = this.quote.value();
    if (!quote) return;
    await this.saving.run(async () =>
      this.quote.set(await this.store.change(quote.id, changes)),
    );
  }
}
