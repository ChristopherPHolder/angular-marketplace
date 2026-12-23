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
  Absence,
  AbsenceStatus,
  absenceTitle,
} from '@marketplace/entities/absence/model';
import {
  AbsenceCard,
  AbsenceHighlight,
  AbsenceInspector,
  AbsenceLabel,
  AbsenceTitlePipe,
} from '@marketplace/entities/absence/ui';
import { AbsencesStore } from '@marketplace/staff/absences/data-access';
import { AbsencePageFacts } from '../absence-page-facts/absence-page-facts';
import { AbsencePageStory } from '../absence-page-story/absence-page-story';

/** The days, the reason, and who stands in. */
@Component({
  selector: 'staff-absence-page',
  imports: [
    AbsenceCard,
    AbsenceHighlight,
    AbsenceInspector,
    AbsenceLabel,
    AbsencePageFacts,
    AbsencePageStory,
    AbsenceTitlePipe,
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
    Slot,
    TextPipe,
  ],
  templateUrl: './absence-page.html',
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
export class AbsencePage {
  private readonly store = inject(AbsencesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('staff.absences.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly absence = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const absence = this.absence.hasValue() ? this.absence.value() : undefined;
    return [
      { label: 'First day', at: absence?.from },
      { label: 'Last day', at: absence?.until },
    ];
  });
  protected readonly steps = computed(() =>
    this.absence.hasValue() && this.permissions.can('staff.absences.manage')
      ? this.store.steps(this.absence.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const absence = this.absence.hasValue()
        ? this.absence.value()
        : undefined;
      return {
        title: absence ? absenceTitle(absence) : 'Absence',
        description: absence?.note,
        isPrivate: true,
      };
    });
  }

  protected async move(status: AbsenceStatus): Promise<void> {
    const absence = this.absence.value();
    if (!absence) return;
    await this.moving.run(async () =>
      this.absence.set(await this.store.move(absence, status)),
    );
  }
  protected async save(changes: Partial<Absence>): Promise<void> {
    const absence = this.absence.value();
    if (!absence) return;
    await this.saving.run(async () =>
      this.absence.set(await this.store.change(absence.id, changes)),
    );
  }
}
