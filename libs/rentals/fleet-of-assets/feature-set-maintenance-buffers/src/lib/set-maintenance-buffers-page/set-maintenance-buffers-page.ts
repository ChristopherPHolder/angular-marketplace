import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { FleetOfAssetsStore } from '@marketplace/rentals/fleet-of-assets/data-access';
import { STEPS } from '../set-maintenance-buffers-steps';

/** Time kept free between two rentals, to check and clean. */
@Component({
  selector: 'rentals-set-maintenance-buffers-page',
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
  templateUrl: './set-maintenance-buffers-page.html',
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
export class SetMaintenanceBuffersPage {
  private readonly store = inject(FleetOfAssetsStore);

  protected readonly kept = this.store.settings('set-maintenance-buffers');

  protected readonly flow = injectFormFlow(
    'rentals/fleet-of-assets/set-maintenance-buffers',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Set maintenance buffers',
      description: 'Time kept free between two rentals, to check and clean.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('set-maintenance-buffers', this.flow.answers()),
    );
  }
}
