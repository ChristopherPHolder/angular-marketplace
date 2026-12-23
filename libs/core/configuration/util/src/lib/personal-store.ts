import { Service, Signal, computed, signal } from '@angular/core';
import {
  NO_LAYERS,
  PersonalLayers,
  Resolved,
  SettingDocument,
  resolveSubject,
} from './personal-layers';

/** Where a person's own choice goes. Without values, it goes away. */
export type KeepChoice = (
  subject: string,
  values: SettingDocument | undefined,
) => void;

/**
 * The layers of whoever is looking, in the market being shown. Empty until
 * `core/configuration/data-access` loads them, so everything starts the way the
 * code has it. It is never part of a page that is kept for everybody.
 */
@Service()
export class PersonalStore {
  private readonly current = signal(NO_LAYERS);
  private keeper: KeepChoice | undefined;

  readonly layers = this.current.asReadonly();
  /** Such as `['regulars']`, for what a page shows only to some. */
  readonly groupIds = computed(
    () => this.current().groups.map(({ id }) => id),
    { equal: (a, b) => a.join() === b.join() },
  );

  read(subject: string): Resolved {
    return resolveSubject(this.current(), subject);
  }

  use(layers: PersonalLayers): void {
    this.current.set(layers);
  }

  keepWith(keeper: KeepChoice): void {
    this.keeper = keeper;
  }

  /** What the person chose themselves. `undefined` goes back to the rest. */
  choose(subject: string, values: SettingDocument | undefined): void {
    this.current.update((layers) => {
      const { [subject]: _, ...others } = layers.person;
      return {
        ...layers,
        person: values ? { ...others, [subject]: values } : others,
      };
    });
    this.keeper?.(subject, values);
  }
}

/** A signal of what applies, with the means to change one's own share of it. */
export interface PersonalSetting<T> extends Signal<T> {
  /** Which layer had the last word, by name of a value. */
  from(name: string): string | undefined;
  /** Changes some values of one's own, and leaves the others. */
  change(values: SettingDocument): void;
  /** Back to what the market and groups say. */
  reset(): void;
}

/**
 * `readonly columns = personalSetting(this.store, 'table:orders', readColumns)`.
 * The `read` makes sense of what was stored, maybe by an older version.
 */
export function personalSetting<T>(
  store: PersonalStore,
  subject: string | (() => string),
  read: (values: SettingDocument) => T,
): PersonalSetting<T> {
  const name = () => (typeof subject === 'function' ? subject() : subject);
  const value = computed(() => read(store.read(name()).values));
  return Object.assign(() => value(), {
    from: (key: string) => store.read(name()).from[key],
    change: (values: SettingDocument) => {
      const own = store.layers().person[name()];
      store.choose(name(), { ...own, ...values });
    },
    reset: () => store.choose(name(), undefined),
  }) as PersonalSetting<T>;
}
