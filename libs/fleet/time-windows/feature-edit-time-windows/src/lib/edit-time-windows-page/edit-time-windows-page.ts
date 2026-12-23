import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TimeWindowsStore } from '@marketplace/fleet/time-windows/data-access';
import { STEPS } from '../edit-time-windows-steps';

/** Orders already placed keep their time. */
@Component({
  selector: 'fleet-edit-time-windows-page',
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
  templateUrl: './edit-time-windows-page.html',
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
export class EditTimeWindowsPage {
  private readonly store = inject(TimeWindowsStore);

  protected readonly kept = this.store.settings('edit-time-windows');

  protected readonly flow = injectFormFlow(
    'fleet/time-windows/edit-time-windows',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Edit time windows',
      description: 'Orders already placed keep their time.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('edit-time-windows', this.flow.answers()),
    );
  }
}
