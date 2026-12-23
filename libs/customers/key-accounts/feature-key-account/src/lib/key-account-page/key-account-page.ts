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
import { Permissions } from '@marketplace/core/permissions/util';
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { KeyAccountsStore } from '@marketplace/customers/key-accounts/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Company,
  CompanyStatus,
  companyTitle,
} from '@marketplace/entities/company/model';
import {
  CompanyHighlight,
  CompanyInspector,
  CompanyLabel,
  CompanyTile,
  CompanyTitlePipe,
} from '@marketplace/entities/company/ui';
import { KeyAccountPageFacts } from '../key-account-page-facts/key-account-page-facts';
import { KeyAccountPageStory } from '../key-account-page-story/key-account-page-story';

/** People, orders and notes of one company. */
@Component({
  selector: 'customers-key-account-page',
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
    KeyAccountPageFacts,
    KeyAccountPageStory,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './key-account-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class KeyAccountPage {
  private readonly store = inject(KeyAccountsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('customers.key-accounts.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly company = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.company.hasValue() &&
    this.permissions.can('customers.key-accounts.manage')
      ? this.store.steps(this.company.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const company = this.company.hasValue()
        ? this.company.value()
        : undefined;
      return {
        title: company ? companyTitle(company) : 'Key account',
        description: company?.note,
        isPrivate: true,
      };
    });
  }

  protected async move(status: CompanyStatus): Promise<void> {
    const company = this.company.value();
    if (!company) return;
    await this.moving.run(async () =>
      this.company.set(await this.store.move(company, status)),
    );
  }
  protected async save(changes: Partial<Company>): Promise<void> {
    const company = this.company.value();
    if (!company) return;
    await this.saving.run(async () =>
      this.company.set(await this.store.change(company.id, changes)),
    );
  }
}
