import { computed, inject } from '@angular/core';
import {
  PersonalStore,
  SettingDocument,
} from '@marketplace/core/configuration/util';
import { injectWidget } from './inject-widget';

/** What somebody chose on a widget itself. */
export interface Preferences<T> {
  (): T;
  choose(choices: SettingDocument): void;
}

/**
 * For a widget that lets people choose something, such as how much it shows:
 * `readonly own = injectPreferences(({ count }) => ({ count: Number(count) }))`.
 * The widget stays as it is and follows the signal.
 *
 * Options a market, group or person set for a widget need nothing from it: the
 * host lays them over those of the placement, see `widget-host`.
 */
export function injectPreferences<T>(
  read: (choices: SettingDocument) => T,
): Preferences<T> {
  const { name = 'unplaced' } = injectWidget();
  const store = inject(PersonalStore);
  const subject = `widget:${name}`;
  const choicesOf = (values: SettingDocument | undefined) =>
    (values?.['choices'] ?? {}) as SettingDocument;
  const value = computed(() => read(choicesOf(store.read(subject).values)));
  return Object.assign(() => value(), {
    choose: (choices: SettingDocument) => {
      const own = store.layers().person[subject];
      store.choose(subject, {
        ...own,
        choices: { ...choicesOf(own), ...choices },
      });
    },
  });
}
