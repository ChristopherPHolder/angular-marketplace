import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Quote,
  QuoteStatus,
  quoteTitle,
} from '@marketplace/entities/quote/model';
import {
  QuoteHighlight,
  QuoteInspector,
  QuoteLabel,
  QuoteTile,
  QuoteTitlePipe,
} from '@marketplace/entities/quote/ui';
import { RequestsForProposalStore } from '@marketplace/sourcing/requests-for-proposal/data-access';
import { ProposalRequestPageFacts } from '../proposal-request-page-facts/proposal-request-page-facts';
import { ProposalRequestPageStory } from '../proposal-request-page-story/proposal-request-page-story';

/** The brief, the documents and the proposals received. */
@Component({
  selector: 'sourcing-proposal-request-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    ProposalRequestPageFacts,
    ProposalRequestPageStory,
    QuoteHighlight,
    QuoteInspector,
    QuoteLabel,
    QuoteTile,
    QuoteTitlePipe,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './proposal-request-page.html',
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
export class ProposalRequestPage {
  private readonly store = inject(RequestsForProposalStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('sourcing.requests-for-proposal.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly quote = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const quote = this.quote.hasValue() ? this.quote.value() : undefined;
    return [
      { label: 'Made', at: quote?.createdAt },
      { label: 'Valid until', at: quote?.validUntil },
    ];
  });
  protected readonly steps = computed(() =>
    this.quote.hasValue() &&
    this.permissions.can('sourcing.requests-for-proposal.manage')
      ? this.store.steps(this.quote.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const quote = this.quote.hasValue() ? this.quote.value() : undefined;
      return {
        title: quote ? quoteTitle(quote) : 'Proposal request',
        description: quote?.conditions,
        isPrivate: true,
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
