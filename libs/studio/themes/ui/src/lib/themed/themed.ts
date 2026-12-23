import { Directive, computed, input } from '@angular/core';
import { readTheme } from '@marketplace/core/theming/util';

/** Puts everything inside in the colors, corners and letters of another theme. */
@Directive({ selector: '[studioThemed]', host: { '[style]': 'variables()' } })
export class Themed {
  readonly studioThemed = input.required<Readonly<Record<string, string>>>();

  /** Only what is safe to write into a style. */
  protected readonly variables = computed(() => ({
    ...Object.fromEntries(
      Object.entries(readTheme(this.studioThemed()).theme).map(
        ([name, value]) => [`--${name}`, value],
      ),
    ),
    background: 'var(--color-background)',
    color: 'var(--color-text)',
    'font-family': 'var(--font-body)',
  }));
}
