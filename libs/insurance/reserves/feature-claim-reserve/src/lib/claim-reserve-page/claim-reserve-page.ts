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
import { ReservesStore } from '@marketplace/insurance/reserves/data-access';
import { ClaimReservePageFacts } from '../claim-reserve-page-facts/claim-reserve-page-facts';

/** The estimate, its changes and what was paid. */
@Component({
  selector: 'insurance-claim-reserve-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    ClaimReservePageFacts,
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
    TextPipe,
  ],
  templateUrl: './claim-reserve-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ClaimReservePage {
  private readonly store = inject(ReservesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('insurance.reserves.manage'),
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
    this.permissions.can('insurance.reserves.manage')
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
        title: ledgerEntry ? ledgerEntryTitle(ledgerEntry) : 'Claim reserve',
        description: 'The estimate, its changes and what was paid.',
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
