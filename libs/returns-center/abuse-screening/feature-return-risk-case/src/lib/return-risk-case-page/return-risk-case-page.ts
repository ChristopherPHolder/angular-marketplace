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
import { userTitle } from '@marketplace/entities/user/model';
import {
  UserHighlight,
  UserInspector,
  UserLabel,
  UserTile,
  UserTitlePipe,
} from '@marketplace/entities/user/ui';
import { AbuseScreeningStore } from '@marketplace/returns-center/abuse-screening/data-access';
import { ReturnRiskCasePageFacts } from '../return-risk-case-page-facts/return-risk-case-page-facts';
import { ReturnRiskCasePageStory } from '../return-risk-case-page-story/return-risk-case-page-story';

/** The history, the signals and what was decided. */
@Component({
  selector: 'returns-center-return-risk-case-page',
  imports: [
    ActionsMenu,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    PageLayout,
    RecordHeading,
    ReturnRiskCasePageFacts,
    ReturnRiskCasePageStory,
    Slot,
    TextPipe,
    UserHighlight,
    UserInspector,
    UserLabel,
    UserTile,
    UserTitlePipe,
  ],
  templateUrl: './return-risk-case-page.html',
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
export class ReturnRiskCasePage {
  private readonly store = inject(AbuseScreeningStore);

  protected readonly id = injectRouteId();
  protected readonly user = this.store.user(this.id);
  private readonly around = this.store.users(() => ({ pageSize: 5 }));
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

  constructor() {
    describePage(() => {
      const user = this.user.hasValue() ? this.user.value() : undefined;
      return {
        title: user ? userTitle(user) : 'Return risk case',
        description: user?.about,
        isPrivate: true,
      };
    });
  }
}
