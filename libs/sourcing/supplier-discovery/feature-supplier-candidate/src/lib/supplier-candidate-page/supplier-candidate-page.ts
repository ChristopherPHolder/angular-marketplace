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
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Supplier,
  SupplierStatus,
  supplierTitle,
} from '@marketplace/entities/supplier/model';
import {
  SupplierHighlight,
  SupplierInspector,
  SupplierLabel,
  SupplierTile,
  SupplierTitlePipe,
} from '@marketplace/entities/supplier/ui';
import { SupplierDiscoveryStore } from '@marketplace/sourcing/supplier-discovery/data-access';
import { SupplierCandidatePageFacts } from '../supplier-candidate-page-facts/supplier-candidate-page-facts';
import { SupplierCandidatePageStory } from '../supplier-candidate-page-story/supplier-candidate-page-story';

/** What they offer, where they are and what others say. */
@Component({
  selector: 'sourcing-supplier-candidate-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    SupplierCandidatePageFacts,
    SupplierCandidatePageStory,
    SupplierHighlight,
    SupplierInspector,
    SupplierLabel,
    SupplierTile,
    SupplierTitlePipe,
    TextPipe,
  ],
  templateUrl: './supplier-candidate-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class SupplierCandidatePage {
  private readonly store = inject(SupplierDiscoveryStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('sourcing.supplier-discovery.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly supplier = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.supplier.hasValue() &&
    this.permissions.can('sourcing.supplier-discovery.manage')
      ? this.store.steps(this.supplier.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const supplier = this.supplier.hasValue()
        ? this.supplier.value()
        : undefined;
      return {
        title: supplier ? supplierTitle(supplier) : 'Supplier candidate',
        description: supplier?.note,
        isPrivate: true,
      };
    });
  }

  protected async move(status: SupplierStatus): Promise<void> {
    const supplier = this.supplier.value();
    if (!supplier) return;
    await this.moving.run(async () =>
      this.supplier.set(await this.store.move(supplier, status)),
    );
  }
  protected async save(changes: Partial<Supplier>): Promise<void> {
    const supplier = this.supplier.value();
    if (!supplier) return;
    await this.saving.run(async () =>
      this.supplier.set(await this.store.change(supplier.id, changes)),
    );
  }
}
