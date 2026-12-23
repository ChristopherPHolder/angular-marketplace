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
import { User, UserStatus, userTitle } from '@marketplace/entities/user/model';
import {
  UserHighlight,
  UserInspector,
  UserLabel,
  UserTile,
  UserTitlePipe,
} from '@marketplace/entities/user/ui';
import { VerificationQueueStore } from '@marketplace/operations/verification-queue/data-access';
import { IdentityReviewPageFacts } from '../identity-review-page-facts/identity-review-page-facts';
import { IdentityReviewPageStory } from '../identity-review-page-story/identity-review-page-story';

/** Compare the card, the photo and the name. */
@Component({
  selector: 'operations-identity-review-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    IdentityReviewPageFacts,
    IdentityReviewPageStory,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
    UserHighlight,
    UserInspector,
    UserLabel,
    UserTile,
    UserTitlePipe,
  ],
  templateUrl: './identity-review-page.html',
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
export class IdentityReviewPage {
  private readonly store = inject(VerificationQueueStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('operations.verification-queue.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly user = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const user = this.user.hasValue() ? this.user.value() : undefined;
    return [
      { label: 'Member since', at: user?.joinedAt },
      { label: 'Last seen', at: user?.lastSeenAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.user.hasValue() &&
    this.permissions.can('operations.verification-queue.manage')
      ? this.store.steps(this.user.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const user = this.user.hasValue() ? this.user.value() : undefined;
      return {
        title: user ? userTitle(user) : 'Identity review',
        description: user?.about,
        isPrivate: true,
      };
    });
  }

  protected async move(status: UserStatus): Promise<void> {
    const user = this.user.value();
    if (!user) return;
    await this.moving.run(async () =>
      this.user.set(await this.store.move(user, status)),
    );
  }
  protected async save(changes: Partial<User>): Promise<void> {
    const user = this.user.value();
    if (!user) return;
    await this.saving.run(async () =>
      this.user.set(await this.store.change(user.id, changes)),
    );
  }
}
