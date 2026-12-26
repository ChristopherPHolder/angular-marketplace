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
  private readonly on = signal<readonly string[]>([]);

  /** Oldest first. */
  readonly ran = this.all.asReadonly();

  setUnavailable(...names: readonly string[]): void {
    this.unavailable.set(names);
  }

  /** These are on, whatever they are about. */
  setOn(...names: readonly string[]): void {
    this.on.set(names);
  }

  isOn({ name }: Action): boolean {
    return this.on().includes(name);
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
