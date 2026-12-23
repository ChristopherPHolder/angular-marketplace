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
  Claim,
  ClaimStatus,
  claimTitle,
} from '@marketplace/entities/claim/model';
import {
  ClaimHighlight,
  ClaimInspector,
  ClaimLabel,
  ClaimTile,
  ClaimTitlePipe,
} from '@marketplace/entities/claim/ui';
import { ClaimsHandlingStore } from '@marketplace/insurance/claims-handling/data-access';
import { CoverClaimFilePageFacts } from '../cover-claim-file-page-facts/cover-claim-file-page-facts';
import { CoverClaimFilePageStory } from '../cover-claim-file-page-story/cover-claim-file-page-story';

/** The loss, the evidence and every step taken. */
@Component({
  selector: 'insurance-cover-claim-file-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    ClaimHighlight,
    ClaimInspector,
    ClaimLabel,
    ClaimTile,
    ClaimTitlePipe,
    CoverClaimFilePageFacts,
    CoverClaimFilePageStory,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './cover-claim-file-page.html',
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
export class CoverClaimFilePage {
  private readonly store = inject(ClaimsHandlingStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('insurance.claims-handling.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly claim = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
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
  protected readonly steps = computed(() =>
    this.claim.hasValue() &&
    this.permissions.can('insurance.claims-handling.manage')
      ? this.store.steps(this.claim.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const claim = this.claim.hasValue() ? this.claim.value() : undefined;
      return {
        title: claim ? claimTitle(claim) : 'Cover claim file',
        description: claim?.description,
        isPrivate: true,
      };
    });
  }

  protected async move(status: ClaimStatus): Promise<void> {
    const claim = this.claim.value();
    if (!claim) return;
    await this.moving.run(async () =>
      this.claim.set(await this.store.move(claim, status)),
    );
  }
  protected async save(changes: Partial<Claim>): Promise<void> {
    const claim = this.claim.value();
    if (!claim) return;
    await this.saving.run(async () =>
      this.claim.set(await this.store.change(claim.id, changes)),
    );
  }
}
