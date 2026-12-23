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
  Incident,
  IncidentStatus,
  incidentTitle,
} from '@marketplace/entities/incident/model';
import {
  IncidentHighlight,
  IncidentInspector,
  IncidentLabel,
  IncidentTile,
  IncidentTitlePipe,
} from '@marketplace/entities/incident/ui';
import { BuildingIncidentsStore } from '@marketplace/facilities/building-incidents/data-access';
import { BuildingIncidentPageFacts } from '../building-incident-page-facts/building-incident-page-facts';
import { BuildingIncidentPageStory } from '../building-incident-page-story/building-incident-page-story';

/** Timeline, damage and actions taken. */
@Component({
  selector: 'facilities-building-incident-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    BuildingIncidentPageFacts,
    BuildingIncidentPageStory,
    Each,
    IncidentHighlight,
    IncidentInspector,
    IncidentLabel,
    IncidentTile,
    IncidentTitlePipe,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './building-incident-page.html',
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
export class BuildingIncidentPage {
  private readonly store = inject(BuildingIncidentsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('facilities.building-incidents.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly incident = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const incident = this.incident.hasValue()
      ? this.incident.value()
      : undefined;
    return [
      { label: 'Started', at: incident?.startedAt },
      { label: 'Solved', at: incident?.resolvedAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.incident.hasValue() &&
    this.permissions.can('facilities.building-incidents.manage')
      ? this.store.steps(this.incident.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const incident = this.incident.hasValue()
        ? this.incident.value()
        : undefined;
      return {
        title: incident ? incidentTitle(incident) : 'Building incident',
        description: incident?.summary,
        isPrivate: true,
      };
    });
  }

  protected async move(status: IncidentStatus): Promise<void> {
    const incident = this.incident.value();
    if (!incident) return;
    await this.moving.run(async () =>
      this.incident.set(await this.store.move(incident, status)),
    );
  }
  protected async save(changes: Partial<Incident>): Promise<void> {
    const incident = this.incident.value();
    if (!incident) return;
    await this.saving.run(async () =>
      this.incident.set(await this.store.change(incident.id, changes)),
    );
  }
}
