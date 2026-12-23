import { Component, computed, inject } from '@angular/core';
import { TaxCollectionStore } from '@marketplace/commissions/tax-collection/data-access';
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
  LedgerEntry,
  LedgerEntryStatus,
  ledgerEntryTitle,
} from '@marketplace/entities/ledger-entry/model';
import {
  LedgerEntryCard,
  LedgerEntryHighlight,
  LedgerEntryInspector,
  LedgerEntryLabel,
  LedgerEntryTitlePipe,
} from '@marketplace/entities/ledger-entry/ui';
import { TaxLinePageFacts } from '../tax-line-page-facts/tax-line-page-facts';

/** Rate, base and country of one entry. */
@Component({
  selector: 'commissions-tax-line-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LedgerEntryCard,
    LedgerEntryHighlight,
    LedgerEntryInspector,
    LedgerEntryLabel,
    LedgerEntryTitlePipe,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TaxLinePageFacts,
    TextPipe,
  ],
  templateUrl: './tax-line-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class TaxLinePage {
  private readonly store = inject(TaxCollectionStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('commissions.tax-collection.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly ledgerEntry = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.ledgerEntry.hasValue() &&
    this.permissions.can('commissions.tax-collection.manage')
      ? this.store.steps(this.ledgerEntry.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const ledgerEntry = this.ledgerEntry.hasValue()
        ? this.ledgerEntry.value()
        : undefined;
      return {
        title: ledgerEntry ? ledgerEntryTitle(ledgerEntry) : 'Tax line',
        description: 'Rate, base and country of one entry.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: LedgerEntryStatus): Promise<void> {
    const ledgerEntry = this.ledgerEntry.value();
    if (!ledgerEntry) return;
    await this.moving.run(async () =>
      this.ledgerEntry.set(await this.store.move(ledgerEntry, status)),
    );
  }
  protected async save(changes: Partial<LedgerEntry>): Promise<void> {
    const ledgerEntry = this.ledgerEntry.value();
    if (!ledgerEntry) return;
    await this.saving.run(async () =>
      this.ledgerEntry.set(await this.store.change(ledgerEntry.id, changes)),
    );
  }
}
