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
import { QualificationStore } from '@marketplace/sourcing/qualification/data-access';
import { QualificationFilePageFacts } from '../qualification-file-page-facts/qualification-file-page-facts';
import { QualificationFilePageStory } from '../qualification-file-page-story/qualification-file-page-story';

/** Their answers, certificates and open points. */
@Component({
  selector: 'sourcing-qualification-file-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    QualificationFilePageFacts,
    QualificationFilePageStory,
    RecordHeading,
    Slot,
    SupplierHighlight,
    SupplierInspector,
    SupplierLabel,
    SupplierTile,
    SupplierTitlePipe,
    TextPipe,
  ],
  templateUrl: './qualification-file-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class QualificationFilePage {
  private readonly store = inject(QualificationStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('sourcing.qualification.manage'),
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
    this.permissions.can('sourcing.qualification.manage')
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
        title: supplier ? supplierTitle(supplier) : 'Qualification file',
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
