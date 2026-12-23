import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { RolesStore } from '@marketplace/organization/roles/data-access';
import { STEPS } from '../create-a-company-role-steps';
import { roleDraftFrom } from '../role-draft';

/** Combine rights into one name that fits your company. */
@Component({
  selector: 'organization-create-a-company-role-page',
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
  templateUrl: './create-a-company-role-page.html',
})
export class CreateACompanyRolePage {
  private readonly store = inject(RolesStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'organization/roles/create-a-company-role',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Create a company role',
      description: 'Combine rights into one name that fits your company.',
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
