import { Component, computed, input } from '@angular/core';

/** A market in its own colors and corners, small enough for a list. */
@Component({
  selector: 'studio-market-tile',
  template: `<span class="sign" aria-hidden="true">{{ name()[0] }}</span>
    <span class="words">
      <strong>{{ name() }}</strong>
      <span>{{ description() }}</span>
    </span>
    <ng-content />`,
  styleUrl: './market-tile.scss',
  host: { '[style]': 'look()' },
})
export class MarketTile {
  readonly name = input.required<string>();
  readonly description = input('');
  readonly theme = input<Readonly<Record<string, string>>>({});

  /** Only what a tile has room for. What isn't safe, the browser drops. */
  protected readonly look = computed(() => {
    const theme = this.theme();
    return {
      '--sign': theme['color-primary'],
      '--on-sign': theme['color-on-primary'] ?? '#ffffff',
      '--sign-radius': theme['radius'],
      '--sign-font': theme['font-heading'],
    };
  });
}
