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
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Shift,
  ShiftStatus,
  shiftTitle,
} from '@marketplace/entities/shift/model';
import {
  ShiftCard,
  ShiftHighlight,
  ShiftInspector,
  ShiftLabel,
  ShiftTitlePipe,
} from '@marketplace/entities/shift/ui';
import { ShiftsStore } from '@marketplace/staff/shifts/data-access';
import { ShiftPageFacts } from '../shift-page-facts/shift-page-facts';
import { ShiftPageStory } from '../shift-page-story/shift-page-story';

/** When and where, who works it, and what to bring. */
@Component({
  selector: 'staff-shift-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    ShiftCard,
    ShiftHighlight,
    ShiftInspector,
    ShiftLabel,
    ShiftPageFacts,
    ShiftPageStory,
    ShiftTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './shift-page.html',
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
export class ShiftPage {
  private readonly store = inject(ShiftsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('staff.shifts.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly shift = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const shift = this.shift.hasValue() ? this.shift.value() : undefined;
    return [
      { label: 'Starts', at: shift?.startsAt },
      { label: 'Ends', at: shift?.endsAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.shift.hasValue() && this.permissions.can('staff.shifts.manage')
      ? this.store.steps(this.shift.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const shift = this.shift.hasValue() ? this.shift.value() : undefined;
      return {
        title: shift ? shiftTitle(shift) : 'Shift',
        description: shift?.note,
        isPrivate: true,
      };
    });
  }

  protected async move(status: ShiftStatus): Promise<void> {
    const shift = this.shift.value();
    if (!shift) return;
    await this.moving.run(async () =>
      this.shift.set(await this.store.move(shift, status)),
    );
  }
  protected async save(changes: Partial<Shift>): Promise<void> {
    const shift = this.shift.value();
    if (!shift) return;
    await this.saving.run(async () =>
      this.shift.set(await this.store.change(shift.id, changes)),
    );
  }
}
