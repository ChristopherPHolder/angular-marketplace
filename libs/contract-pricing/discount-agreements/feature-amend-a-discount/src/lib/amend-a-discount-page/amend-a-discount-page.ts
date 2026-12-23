import { Component, inject } from '@angular/core';
import { DiscountAgreementsStore } from '@marketplace/contract-pricing/discount-agreements/data-access';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { STEPS } from '../amend-a-discount-steps';
import { contractAnswers, contractChangesFrom } from '../contract-answers';

/** Change the rate or the period of a running agreement. */
@Component({
  selector: 'contract-pricing-amend-a-discount-page',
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
  templateUrl: './amend-a-discount-page.html',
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
export class AmendADiscountPage {
  private readonly store = inject(DiscountAgreementsStore);

  protected readonly id = injectRouteId();

  protected readonly contract = this.store.one(this.id);
  protected readonly flow = injectFormFlow(
    'contract-pricing/discount-agreements/amend-a-discount',
    STEPS,
    {
      start: () =>
        this.contract.hasValue() ? contractAnswers(this.contract.value()) : {},
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Amend a discount',
      description: 'Change the rate or the period of a running agreement.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const changes = contractChangesFrom(
        this.flow.answers(),
        this.contract.value()?.value.currency ?? 'EUR',
      );
      this.contract.set(await this.store.change(this.id(), changes));
    });
  }
}
