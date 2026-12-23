import { Component, computed, inject } from '@angular/core';
import { ActionsMenu, MenuAction } from '@marketplace/core/actions/ui';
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
import { TimelinesStore } from '@marketplace/customers/timelines/data-access';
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
import { CustomerTimelinePageFacts } from '../customer-timeline-page-facts/customer-timeline-page-facts';
import { CustomerTimelinePageStory } from '../customer-timeline-page-story/customer-timeline-page-story';

const ACTIONS: readonly MenuAction[] = [
  {
    name: 'message.start',
    label: 'Write a message',
    icon: 'message',
    isMain: true,
  },
];

/** Orders, messages and calls of one person, newest first. */
@Component({
  selector: 'customers-customer-timeline-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    CustomerTimelinePageFacts,
    CustomerTimelinePageStory,
    Each,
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
  templateUrl: './customer-timeline-page.html',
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
export class CustomerTimelinePage {
  private readonly store = inject(TimelinesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('customers.timelines.manage'),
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

  protected readonly actions = ACTIONS;
  protected readonly moments = computed((): readonly Moment[] => {
    const user = this.user.hasValue() ? this.user.value() : undefined;
    return [
      { label: 'Member since', at: user?.joinedAt },
      { label: 'Last seen', at: user?.lastSeenAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.user.hasValue() && this.permissions.can('customers.timelines.manage')
      ? this.store.steps(this.user.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const user = this.user.hasValue() ? this.user.value() : undefined;
      return {
        title: user ? userTitle(user) : 'Customer timeline',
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
