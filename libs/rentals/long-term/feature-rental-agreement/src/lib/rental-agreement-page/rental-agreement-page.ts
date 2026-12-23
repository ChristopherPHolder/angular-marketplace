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
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Contract,
  ContractStatus,
  contractTitle,
} from '@marketplace/entities/contract/model';
import {
  ContractHighlight,
  ContractInspector,
  ContractLabel,
  ContractTile,
  ContractTitlePipe,
} from '@marketplace/entities/contract/ui';
import { LongTermStore } from '@marketplace/rentals/long-term/data-access';
import { RentalAgreementPageFacts } from '../rental-agreement-page-facts/rental-agreement-page-facts';
import { RentalAgreementPageStory } from '../rental-agreement-page-story/rental-agreement-page-story';

/** Term, monthly rate, and what is included. */
@Component({
  selector: 'rentals-rental-agreement-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    ContractHighlight,
    ContractInspector,
    ContractLabel,
    ContractTile,
    ContractTitlePipe,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    RentalAgreementPageFacts,
    RentalAgreementPageStory,
    Slot,
    TextPipe,
  ],
  templateUrl: './rental-agreement-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class RentalAgreementPage {
  private readonly store = inject(LongTermStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly contract = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const contract = this.contract.hasValue()
      ? this.contract.value()
      : undefined;
    return [
      { label: 'Starts', at: contract?.startsAt },
      { label: 'Ends', at: contract?.endsAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.contract.hasValue() ? this.store.steps(this.contract.value()) : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const contract = this.contract.hasValue()
        ? this.contract.value()
        : undefined;
      return {
        title: contract ? contractTitle(contract) : 'Rental agreement',
        description: 'Term, monthly rate, and what is included.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: ContractStatus): Promise<void> {
    const contract = this.contract.value();
    if (!contract) return;
    await this.moving.run(async () =>
      this.contract.set(await this.store.move(contract, status)),
    );
  }
  protected async save(changes: Partial<Contract>): Promise<void> {
    const contract = this.contract.value();
    if (!contract) return;
    await this.saving.run(async () =>
      this.contract.set(await this.store.change(contract.id, changes)),
    );
  }
}
