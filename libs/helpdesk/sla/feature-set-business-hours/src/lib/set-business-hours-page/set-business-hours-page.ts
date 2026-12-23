import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SlaStore } from '@marketplace/helpdesk/sla/data-access';
import { STEPS } from '../set-business-hours-steps';

/** The clock of a promise runs only while the desk is open. */
@Component({
  selector: 'helpdesk-set-business-hours-page',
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
  templateUrl: './set-business-hours-page.html',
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
export class SetBusinessHoursPage {
  private readonly store = inject(SlaStore);

  protected readonly kept = this.store.settings('set-business-hours');

  protected readonly flow = injectFormFlow(
    'helpdesk/sla/set-business-hours',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Set business hours',
      description: 'The clock of a promise runs only while the desk is open.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('set-business-hours', this.flow.answers()),
    );
  }
}
