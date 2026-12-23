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
  Subscription,
  SubscriptionStatus,
  subscriptionTitle,
} from '@marketplace/entities/subscription/model';
import {
  SubscriptionCard,
  SubscriptionHighlight,
  SubscriptionInspector,
  SubscriptionLabel,
  SubscriptionTitlePipe,
} from '@marketplace/entities/subscription/ui';
import { RetentionStore } from '@marketplace/recurring/retention/data-access';
import { CancellationCasePageFacts } from '../cancellation-case-page-facts/cancellation-case-page-facts';
import { CancellationCasePageStory } from '../cancellation-case-page-story/cancellation-case-page-story';

/** Their history, reason and what was offered. */
@Component({
  selector: 'recurring-cancellation-case-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    CancellationCasePageFacts,
    CancellationCasePageStory,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    SubscriptionCard,
    SubscriptionHighlight,
    SubscriptionInspector,
    SubscriptionLabel,
    SubscriptionTitlePipe,
    TextPipe,
  ],
  templateUrl: './cancellation-case-page.html',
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
export class CancellationCasePage {
  private readonly store = inject(RetentionStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('recurring.retention.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly subscription = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const subscription = this.subscription.hasValue()
      ? this.subscription.value()
      : undefined;
    return [
      { label: 'Next payment', at: subscription?.nextAt },
      { label: 'Since', at: subscription?.startedAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.subscription.hasValue() &&
    this.permissions.can('recurring.retention.manage')
      ? this.store.steps(this.subscription.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const subscription = this.subscription.hasValue()
        ? this.subscription.value()
        : undefined;
      return {
        title: subscription
          ? subscriptionTitle(subscription)
          : 'Cancellation case',
        description: 'Their history, reason and what was offered.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: SubscriptionStatus): Promise<void> {
    const subscription = this.subscription.value();
    if (!subscription) return;
    await this.moving.run(async () =>
      this.subscription.set(await this.store.move(subscription, status)),
    );
  }
  protected async save(changes: Partial<Subscription>): Promise<void> {
    const subscription = this.subscription.value();
    if (!subscription) return;
    await this.saving.run(async () =>
      this.subscription.set(await this.store.change(subscription.id, changes)),
    );
  }
}
