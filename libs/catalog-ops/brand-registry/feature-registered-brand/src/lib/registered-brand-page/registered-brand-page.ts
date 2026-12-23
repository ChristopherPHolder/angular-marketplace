import { Component, computed, inject } from '@angular/core';
import { BrandRegistryStore } from '@marketplace/catalog-ops/brand-registry/data-access';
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
import { RegisteredBrandPageFacts } from '../registered-brand-page-facts/registered-brand-page-facts';
import { RegisteredBrandPageStory } from '../registered-brand-page-story/registered-brand-page-story';

/** Its owner, its products and authorised sellers. */
@Component({
  selector: 'catalog-ops-registered-brand-page',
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
    RecordHeading,
    RegisteredBrandPageFacts,
    RegisteredBrandPageStory,
    Slot,
    TextPipe,
  ],
  templateUrl: './registered-brand-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class RegisteredBrandPage {
  private readonly store = inject(BrandRegistryStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('catalog-ops.brand-registry.manage'),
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

  constructor() {
    describePage(() => {
      const company = this.company.hasValue()
        ? this.company.value()
        : undefined;
      return {
        title: company ? companyTitle(company) : 'Registered brand',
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
