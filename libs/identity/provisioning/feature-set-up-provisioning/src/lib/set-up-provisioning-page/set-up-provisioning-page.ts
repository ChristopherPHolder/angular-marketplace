import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ProvisioningStore } from '@marketplace/identity/provisioning/data-access';
import { STEPS } from '../set-up-provisioning-steps';

/** People join and leave, and their access follows. */
@Component({
  selector: 'identity-set-up-provisioning-page',
  imports: [
    Alert,
    FormFlowView,
    LoadFailure,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './set-up-provisioning-page.html',
  styles: `
    ds-loading-state {
      display: block;
      max-inline-size: 42rem;
    }
    ds-alert {
      margin-block-end: calc(var(--space) * 4);
    }
  `,
})
export class SetUpProvisioningPage {
  private readonly store = inject(ProvisioningStore);

  protected readonly kept = this.store.settings('set-up-provisioning');

  protected readonly flow = injectFormFlow(
    'identity/provisioning/set-up-provisioning',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Set up provisioning',
      description: 'People join and leave, and their access follows.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('set-up-provisioning', this.flow.answers()),
    );
  }
}
