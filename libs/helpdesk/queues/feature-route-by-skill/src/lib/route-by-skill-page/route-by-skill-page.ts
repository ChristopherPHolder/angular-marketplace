import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { QueuesStore } from '@marketplace/helpdesk/queues/data-access';
import { STEPS } from '../route-by-skill-steps';

/** Send each ticket to somebody who knows the subject. */
@Component({
  selector: 'helpdesk-route-by-skill-page',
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
  templateUrl: './route-by-skill-page.html',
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
export class RouteBySkillPage {
  private readonly store = inject(QueuesStore);

  protected readonly kept = this.store.settings('route-by-skill');

  protected readonly flow = injectFormFlow(
    'helpdesk/queues/route-by-skill',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Route by skill',
      description: 'Send each ticket to somebody who knows the subject.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('route-by-skill', this.flow.answers()),
    );
  }
}
