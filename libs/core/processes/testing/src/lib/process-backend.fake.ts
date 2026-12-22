import {
  Process,
  ProcessBackend,
  ProcessRun,
} from '@marketplace/core/processes/util';
import { DEPOSIT_PROCESS } from './process.mother';

/** Does every move at once, and knows nothing about who may do what. */
export class ProcessBackendFake implements ProcessBackend {
  private isTaken = false;

  constructor(
    private readonly processes: readonly Process[] = [DEPOSIT_PROCESS],
  ) {}

  /** From now on, somebody else was always first. */
  letSomebodyElseBeFirst(): void {
    this.isTaken = true;
  }

  async move(run: ProcessRun, move: string): Promise<ProcessRun> {
    if (this.isTaken) throw new Error('Somebody else was first');
    const process = this.processes.find(({ name }) => name === run.process);
    const moves = process?.states[run.state]?.moves ?? [];
    const state = moves.find(({ name }) => name === move)?.to;
    if (!state) throw new Error(`${run.process} can't ${move} now`);
    const at = new Date().toISOString();
    return { ...run, state, history: [...run.history, { state, at }] };
  }
}
