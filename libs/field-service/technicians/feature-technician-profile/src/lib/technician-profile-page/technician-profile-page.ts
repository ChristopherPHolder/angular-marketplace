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
import { NextSteps } from '@marketplace/core/processes/ui';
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
import { TechniciansStore } from '@marketplace/field-service/technicians/data-access';
import { TechnicianProfilePageFacts } from '../technician-profile-page-facts/technician-profile-page-facts';
import { TechnicianProfilePageStory } from '../technician-profile-page-story/technician-profile-page-story';

/** Skills, certificates and visits. */
@Component({
  selector: 'field-service-technician-profile-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TechnicianProfilePageFacts,
    TechnicianProfilePageStory,
    TextPipe,
    UserHighlight,
    UserInspector,
    UserLabel,
    UserTile,
    UserTitlePipe,
  ],
  templateUrl: './technician-profile-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class TechnicianProfilePage {
  private readonly store = inject(TechniciansStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly user = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.user.hasValue() ? this.store.steps(this.user.value()) : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const user = this.user.hasValue() ? this.user.value() : undefined;
      return {
        title: user ? userTitle(user) : 'Technician profile',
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
