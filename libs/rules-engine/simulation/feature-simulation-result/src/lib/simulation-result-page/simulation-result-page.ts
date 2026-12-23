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
  Experiment,
  ExperimentStatus,
  experimentTitle,
} from '@marketplace/entities/experiment/model';
import {
  ExperimentHighlight,
  ExperimentInspector,
  ExperimentLabel,
  ExperimentTile,
  ExperimentTitlePipe,
} from '@marketplace/entities/experiment/ui';
import { SimulationStore } from '@marketplace/rules-engine/simulation/data-access';
import { SimulationResultPageFacts } from '../simulation-result-page-facts/simulation-result-page-facts';
import { SimulationResultPageStory } from '../simulation-result-page-story/simulation-result-page-story';

/** What would have happened, next to what did. */
@Component({
  selector: 'rules-engine-simulation-result-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    ExperimentHighlight,
    ExperimentInspector,
    ExperimentLabel,
    ExperimentTile,
    ExperimentTitlePipe,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    SimulationResultPageFacts,
    SimulationResultPageStory,
    Slot,
    TextPipe,
  ],
  templateUrl: './simulation-result-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class SimulationResultPage {
  private readonly store = inject(SimulationStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('rules-engine.simulation.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly experiment = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.experiment.hasValue() &&
    this.permissions.can('rules-engine.simulation.manage')
      ? this.store.steps(this.experiment.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const experiment = this.experiment.hasValue()
        ? this.experiment.value()
        : undefined;
      return {
        title: experiment ? experimentTitle(experiment) : 'Simulation result',
        description: experiment?.hypothesis,
        isPrivate: true,
      };
    });
  }

  protected async move(status: ExperimentStatus): Promise<void> {
    const experiment = this.experiment.value();
    if (!experiment) return;
    await this.moving.run(async () =>
      this.experiment.set(await this.store.move(experiment, status)),
    );
  }
  protected async save(changes: Partial<Experiment>): Promise<void> {
    const experiment = this.experiment.value();
    if (!experiment) return;
    await this.saving.run(async () =>
      this.experiment.set(await this.store.change(experiment.id, changes)),
    );
  }
}
