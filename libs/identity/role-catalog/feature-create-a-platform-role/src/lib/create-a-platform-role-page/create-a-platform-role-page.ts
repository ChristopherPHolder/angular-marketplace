import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { RoleCatalogStore } from '@marketplace/identity/role-catalog/data-access';
import { STEPS } from '../create-a-platform-role-steps';
import { roleDraftFrom } from '../role-draft';

/** Give a job just what it needs. */
@Component({
  selector: 'identity-create-a-platform-role-page',
  imports: [
    Button,
    FormFlowView,
    FormSuccess,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './create-a-platform-role-page.html',
})
export class CreateAPlatformRolePage {
  private readonly store = inject(RoleCatalogStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'identity/role-catalog/create-a-platform-role',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Create a platform role',
      description: 'Give a job just what it needs.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = roleDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
