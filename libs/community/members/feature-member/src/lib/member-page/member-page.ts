import { Component, computed, inject } from '@angular/core';
import { MembersStore } from '@marketplace/community/members/data-access';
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
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { User, userTitle } from '@marketplace/entities/user/model';
import {
  UserHighlight,
  UserInspector,
  UserLabel,
  UserTile,
  UserTitlePipe,
} from '@marketplace/entities/user/ui';
import { MemberPageFacts } from '../member-page-facts/member-page-facts';
import { MemberPageStory } from '../member-page-story/member-page-story';

/** Who they are, and what they share. */
@Component({
  selector: 'community-member-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    MemberPageFacts,
    MemberPageStory,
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
  templateUrl: './member-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class MemberPage {
  private readonly store = inject(MembersStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly user = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const user = this.user.hasValue() ? this.user.value() : undefined;
      return {
        title: user ? userTitle(user) : 'Member',
        description: user?.about,
        image: user?.picture?.src,
      };
    });
  }

  protected async save(changes: Partial<User>): Promise<void> {
    const user = this.user.value();
    if (!user) return;
    await this.saving.run(async () =>
      this.user.set(await this.store.change(user.id, changes)),
    );
  }
}
