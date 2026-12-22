import { Service, Signal, signal } from '@angular/core';
import { AddressParams } from './page-key';

/**
 * The part of the address behind the question mark. By itself it only remembers,
 * which is enough for tests. `core/page-state/data-access` connects the real one.
 */
@Service()
export class PageAddress {
  private readonly own = signal<AddressParams>({});

  /** Also what was changed just now and isn't in the address yet. */
  readonly params: Signal<AddressParams> = this.own.asReadonly();

  /** Leaves the others alone. `undefined` takes one out. */
  change(changes: Readonly<Record<string, string | undefined>>): void {
    this.own.update((params) => withChanges(params, changes));
  }
}

export function withChanges(
  params: AddressParams,
  changes: Readonly<Record<string, string | undefined>>,
): AddressParams {
  return Object.fromEntries(
    Object.entries({ ...params, ...changes }).flatMap(([name, value]) =>
      value === undefined ? [] : [[name, value]],
    ),
  );
}
