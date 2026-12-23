import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Company, companyTitle } from '@marketplace/entities/company/model';
import {
  CompanyHighlight,
  CompanyInspector,
  CompanyLabel,
  CompanyTile,
  CompanyTitlePipe,
} from '@marketplace/entities/company/ui';
import { PaymentTermsStore } from '@marketplace/organization/payment-terms/data-access';
import { PaymentTermPageFacts } from '../payment-term-page-facts/payment-term-page-facts';
import { PaymentTermPageStory } from '../payment-term-page-story/payment-term-page-story';

/** Days to pay, discounts and the credit limit. */
@Component({
  selector: 'organization-payment-term-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    CompanyHighlight,
    CompanyInspector,
    CompanyLabel,
    CompanyTile,
    CompanyTitlePipe,
    Each,
    LoadFailure,
    LoadingState,
    PageLayout,
    PaymentTermPageFacts,
    PaymentTermPageStory,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './payment-term-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class PaymentTermPage {
  private readonly store = inject(PaymentTermsStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly company = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const company = this.company.hasValue()
        ? this.company.value()
        : undefined;
      return {
        title: company ? companyTitle(company) : 'Payment term',
        description: company?.note,
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<Company>): Promise<void> {
    const company = this.company.value();
    if (!company) return;
    await this.saving.run(async () =>
      this.company.set(await this.store.change(company.id, changes)),
    );
  }
}
