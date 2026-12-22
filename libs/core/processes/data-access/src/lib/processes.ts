import { InjectionToken, Service, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Permissions } from '@marketplace/core/permissions/util';
import {
  Process,
  ProcessBackend,
  ProcessMove,
  ProcessRun,
  ProgressStep,
  movesFor,
  progressOf,
} from '@marketplace/core/processes/util';

export const PROCESSES = new InjectionToken<readonly (readonly Process[])[]>(
  'Processes',
);
export const PROCESS_BACKEND = new InjectionToken<ProcessBackend>(
  'ProcessBackend',
);

/** Where a sale, booking or claim is, and what the current person can do about it. */
@Service({ autoProvided: false })
export class Processes {
  private readonly permissions = inject(Permissions);
  private readonly market = inject(MarketStore);
  private readonly backend = inject(PROCESS_BACKEND);
  private readonly all = new Map(
    inject(PROCESSES)
      .flat()
      .map((process) => [process.name, process]),
  );
  private readonly modules = computed(
    () => new Set(this.market.configuration().modules),
  );

  /** Reactive when read in a template or `computed()`, like the one below. */
  steps(run: ProcessRun): readonly ProgressStep[] {
    const modules = this.modules();
    return progressOf(this.find(run), run, (module) => modules.has(module));
  }

  moves(run: ProcessRun): readonly ProcessMove[] {
    return movesFor(this.find(run), run, (permission) =>
      this.permissions.can(permission),
    );
  }

  /** Answers how it stands afterwards. Rejects when it isn't possible (anymore). */
  async move(run: ProcessRun, move: string): Promise<ProcessRun> {
    if (!this.moves(run).some(({ name }) => name === move)) {
      throw new Error(`Can't ${move} ${run.process} ${run.id} now`);
    }
    return this.backend.move(run, move);
  }

  private find({ process }: ProcessRun): Process {
    const found = this.all.get(process);
    if (!found) throw new Error(`There is no process "${process}"`);
    return found;
  }
}
