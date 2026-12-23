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
import { AccountContactsStore } from '@marketplace/organization/account-contacts/data-access';
import { AccountContactPageFacts } from '../account-contact-page-facts/account-contact-page-facts';
import { AccountContactPageStory } from '../account-contact-page-story/account-contact-page-story';

/** What they look after and how to reach them. */
@Component({
  selector: 'organization-account-contact-page',
  imports: [
    AccountContactPageFacts,
    AccountContactPageStory,
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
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
  templateUrl: './account-contact-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class AccountContactPage {
  private readonly store = inject(AccountContactsStore);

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
        title: user ? userTitle(user) : 'Account contact',
        description: user?.about,
        isPrivate: true,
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
