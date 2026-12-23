import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { claimTitle } from '@marketplace/entities/claim/model';
import {
  ClaimHighlight,
  ClaimInspector,
  ClaimLabel,
  ClaimTile,
  ClaimTitlePipe,
} from '@marketplace/entities/claim/ui';
import { RefundDecisionsStore } from '@marketplace/returns-center/refund-decisions/data-access';
import { RefundDecisionPageFacts } from '../refund-decision-page-facts/refund-decision-page-facts';
import { RefundDecisionPageStory } from '../refund-decision-page-story/refund-decision-page-story';

/** The payment, the claim and what was decided. */
@Component({
  selector: 'returns-center-refund-decision-page',
  imports: [
    ActionsMenu,
    Arrangement,
    ClaimHighlight,
    ClaimInspector,
    ClaimLabel,
    ClaimTile,
    ClaimTitlePipe,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    PageLayout,
    RecordHeading,
    RefundDecisionPageFacts,
    RefundDecisionPageStory,
    Slot,
    TextPipe,
  ],
  templateUrl: './refund-decision-page.html',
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
export class RefundDecisionPage {
  private readonly store = inject(RefundDecisionsStore);

  protected readonly id = injectRouteId();
  protected readonly claim = this.store.claim(this.id);
  private readonly around = this.store.claims(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const claim = this.claim.hasValue() ? this.claim.value() : undefined;
    return [
      { label: 'Opened', at: claim?.openedAt },
      { label: 'Answer until', at: claim?.answerBy },
    ];
  });

  constructor() {
    describePage(() => {
      const claim = this.claim.hasValue() ? this.claim.value() : undefined;
      return {
        title: claim ? claimTitle(claim) : 'Refund decision',
        description: claim?.description,
        isPrivate: true,
      };
    });
  }
}
