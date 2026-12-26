import { Component, computed, inject } from '@angular/core';
import { keepShowing } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ListEmpty, ListPages } from '@marketplace/core/tables/ui';
import { Button } from '@marketplace/design-system/button';
import { whoseTurn } from '@marketplace/entities/claim/model';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ClaimsStore } from '@marketplace/orders/claims/data-access';
import { ClaimsGroup } from '../claims-group/claims-group';

/** Everything somebody sent back or reported. What waits for them comes first. */
@Component({
  selector: 'orders-claims-page',
  imports: [
    Button,
    LoadingState,
    ClaimsGroup,
    ErrorMessage,
    ListEmpty,
    ListPages,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './claims-page.html',
  styles: `
    header {
      display: flex;
      flex-wrap: wrap;
      align-items: start;
      justify-content: space-between;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class ClaimsPage {
  private readonly store = inject(ClaimsStore);

  /** What is done can be a long list. What is open never is. */
  protected readonly address = injectListAddress({
    sort: '-openedAt',
    always: { status: 'decided,withdrawn' },
    pageSize: 10,
  });
  protected readonly closed = keepShowing(
    this.store.list(this.address.request),
  );
  protected readonly open = this.store.list(() => ({
    filters: {
      status: 'open,waiting-for-seller,waiting-for-buyer,escalated',
    },
    sort: 'answerBy',
    pageSize: 50,
  }));
  private readonly running = computed(() =>
    this.open.hasValue() ? this.open.value().items : [],
  );
  protected readonly yours = computed(() =>
    this.running().filter((claim) => whoseTurn(claim) === 'buyer'),
  );
  protected readonly others = computed(() =>
    this.running().filter((claim) => whoseTurn(claim) !== 'buyer'),
  );

  constructor() {
    describePage(() => ({ title: 'Returns and claims', isPrivate: true }));
  }

  protected again(): void {
    this.open.reload();
    this.closed.reload();
  }
}
