import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
  signal,
} from '@angular/core';
import { Action, Actions } from '@marketplace/core/actions/util';

/** Runs nothing, and remembers what was asked for. Everything is available. */
@Service({ autoProvided: false })
export class ActionsFake extends Actions {
  private readonly all = signal<readonly Action[]>([]);
  private readonly unavailable = signal<readonly string[]>([]);

  /** Oldest first. */
  readonly ran = this.all.asReadonly();

  setUnavailable(...names: readonly string[]): void {
    this.unavailable.set(names);
  }

  isAvailable(name: string): boolean {
    return !this.unavailable().includes(name);
  }

  async run(action: Action): Promise<void> {
    if (!this.isAvailable(action.name)) return;
    this.all.update((all) => [...all, action]);
  }
}

export function provideActionsFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ActionsFake,
    { provide: Actions, useExisting: ActionsFake },
  ]);
}
