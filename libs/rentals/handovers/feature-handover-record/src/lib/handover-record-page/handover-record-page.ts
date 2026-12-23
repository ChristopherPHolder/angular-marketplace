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
  Rental,
  RentalStatus,
  rentalTitle,
} from '@marketplace/entities/rental/model';
import {
  RentalHighlight,
  RentalInspector,
  RentalLabel,
  RentalTile,
  RentalTitlePipe,
} from '@marketplace/entities/rental/ui';
import { HandoversStore } from '@marketplace/rentals/handovers/data-access';
import { HandoverRecordPageFacts } from '../handover-record-page-facts/handover-record-page-facts';
import { HandoverRecordPageStory } from '../handover-record-page-story/handover-record-page-story';

/** Condition, pictures, fuel and meter at the handover. */
@Component({
  selector: 'rentals-handover-record-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    HandoverRecordPageFacts,
    HandoverRecordPageStory,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    RentalHighlight,
    RentalInspector,
    RentalLabel,
    RentalTile,
    RentalTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './handover-record-page.html',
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
export class HandoverRecordPage {
  private readonly store = inject(HandoversStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly rental = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const rental = this.rental.hasValue() ? this.rental.value() : undefined;
    return [
      { label: 'From', at: rental?.from },
      { label: 'Until', at: rental?.until },
      { label: 'Returned', at: rental?.returnedAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.rental.hasValue() ? this.store.steps(this.rental.value()) : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const rental = this.rental.hasValue() ? this.rental.value() : undefined;
      return {
        title: rental ? rentalTitle(rental) : 'Handover record',
        description: rental?.damage,
        isPrivate: true,
      };
    });
  }

  protected async move(status: RentalStatus): Promise<void> {
    const rental = this.rental.value();
    if (!rental) return;
    await this.moving.run(async () =>
      this.rental.set(await this.store.move(rental, status)),
    );
  }
  protected async save(changes: Partial<Rental>): Promise<void> {
    const rental = this.rental.value();
    if (!rental) return;
    await this.saving.run(async () =>
      this.rental.set(await this.store.change(rental.id, changes)),
    );
  }
}
