import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { KindRow } from '@marketplace/core/kinds/ui';
import {
  PageHeading,
  PageLayout,
  PageSection,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ListEmpty } from '@marketplace/core/tables/ui';
import { Button } from '@marketplace/design-system/button';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { REVIEW_KIND } from '@marketplace/entities/review/model';
import { ReputationStore } from '@marketplace/selling/reputation/data-access';
import { ReputationOverview } from '../reputation-overview/reputation-overview';

const RECEIVED = 'selling/reputation/reviews-received';

/** What buyers think of a seller, and whom to answer first. */
@Component({
  selector: 'selling-reputation-page',
  imports: [
    Button,
    ErrorMessage,
    KindRow,
    ListEmpty,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    PageSection,
    ReputationOverview,
    Slot,
    TextPipe,
  ],
  templateUrl: './reputation-page.html',
  styleUrl: './reputation-page.scss',
})
export class ReputationPage {
  protected readonly reviewKind = REVIEW_KIND;
  private readonly store = inject(ReputationStore);

  protected readonly received = RECEIVED;
  protected readonly now = new Date();
  protected readonly seller = this.store.self();
  /** As many as one answer can hold. Older ones say little about today. */
  protected readonly reviews = this.store.list(() => ({
    sort: '-writtenAt',
    pageSize: 100,
  }));
  /** The unhappy ones first: an answer changes most there. */
  protected readonly waiting = this.store.list(() => ({
    filters: { answer: '-' },
    sort: 'rating',
    pageSize: 3,
  }));

  constructor() {
    describePage(() => ({ title: 'Reputation', isPrivate: true }));
  }
}
