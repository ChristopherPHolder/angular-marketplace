import { ProcessRun } from './process';

/** Where processes really happen. Whoever provides `Processes` says how to reach it. */
export interface ProcessBackend {
  /**
   * Checks again whether this is allowed, does it, and answers what it looks
   * like now. Rejects when somebody else was first.
   */
  move(run: ProcessRun, move: string): Promise<ProcessRun>;
}
