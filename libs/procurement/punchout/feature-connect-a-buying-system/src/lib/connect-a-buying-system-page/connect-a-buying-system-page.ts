import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PunchoutStore } from '@marketplace/procurement/punchout/data-access';
import { STEPS } from '../connect-a-buying-system-steps';

/** The addresses and names both sides have to agree on. */
@Component({
  selector: 'procurement-connect-a-buying-system-page',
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
  templateUrl: './connect-a-buying-system-page.html',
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
export class ConnectABuyingSystemPage {
  private readonly store = inject(PunchoutStore);

  protected readonly kept = this.store.settings('connect-a-buying-system');

  protected readonly flow = injectFormFlow(
    'procurement/punchout/connect-a-buying-system',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Connect a buying system',
      description: 'The addresses and names both sides have to agree on.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('connect-a-buying-system', this.flow.answers()),
    );
  }
}
