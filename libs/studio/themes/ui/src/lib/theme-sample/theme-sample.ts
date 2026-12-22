import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readTheme } from '@marketplace/core/theming/util';

/** A few things people see everywhere, in the colors, corners and letters of a theme. */
@Component({
  selector: 'studio-theme-sample',
  imports: [TextPipe],
  template: `<div class="card">
      <span class="picture"></span>
      <strong>{{ 'A listing' | text }}</strong>
      <span class="quiet">{{ 'What it is like' | text }}</span>
      <span class="button">{{ 'Buy' | text }}</span>
    </div>
    <ul class="colors">
      @for (color of colors(); track $index) {
        <li [style.background]="color"></li>
      }
    </ul>`,
  styleUrl: './theme-sample.scss',
  host: { '[style]': 'variables()', 'aria-hidden': 'true' },
})
export class ThemeSample {
  readonly theme = input.required<Readonly<Record<string, string>>>();

  /** Only what is safe to write into a style. */
  private readonly read = computed(() => readTheme(this.theme()).theme);
  protected readonly variables = computed(() =>
    Object.fromEntries(
      Object.entries(this.read()).map(([name, value]) => [`--${name}`, value]),
    ),
  );
  protected readonly colors = computed(() => {
    const theme = this.read();
    return [
      theme['color-primary'],
      theme['color-text'],
      theme['color-surface'],
      theme['color-focus'],
    ].filter(Boolean);
  });
}
