import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RedemptionsStore } from '@marketplace/rewards/redemptions/data-access';
import { STEPS } from '../set-redemption-limits-steps';

/** Keep one busy account from emptying the shelf. */
@Component({
  selector: 'rewards-set-redemption-limits-page',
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
  templateUrl: './set-redemption-limits-page.html',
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
export class SetRedemptionLimitsPage {
  private readonly store = inject(RedemptionsStore);

  protected readonly kept = this.store.settings('set-redemption-limits');

  protected readonly flow = injectFormFlow(
    'rewards/redemptions/set-redemption-limits',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Set redemption limits',
      description: 'Keep one busy account from emptying the shelf.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('set-redemption-limits', this.flow.answers()),
    );
  }
}
