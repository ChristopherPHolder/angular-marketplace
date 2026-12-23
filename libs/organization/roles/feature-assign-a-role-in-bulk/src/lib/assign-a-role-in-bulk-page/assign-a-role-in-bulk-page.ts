import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RolesStore } from '@marketplace/organization/roles/data-access';
import { STEPS } from '../assign-a-role-in-bulk-steps';

/** Give many people the same role in one go. */
@Component({
  selector: 'organization-assign-a-role-in-bulk-page',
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
  templateUrl: './assign-a-role-in-bulk-page.html',
})
export class AssignARoleInBulkPage {
  private readonly store = inject(RolesStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'organization/roles/assign-a-role-in-bulk',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Assign a role in bulk',
      description: 'Give many people the same role in one go.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'assign-a-role-in-bulk',
        this.flow.answers(),
        this.userId(),
      ),
    );
  }
}
