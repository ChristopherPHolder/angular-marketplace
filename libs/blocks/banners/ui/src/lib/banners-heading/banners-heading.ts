import { Component, booleanAttribute, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

/** What a block starts with. Draws nothing when a market leaves both out. */
@Component({
  selector: 'blocks-banners-heading',
  imports: [TextPipe],
  template: `@if (heading()) {
      <h2>{{ heading() | text }}</h2>
    }
    @if (text()) {
      <p>{{ text() | text }}</p>
    }`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 2);
    }
    :host(.centred) {
      text-align: center;
      justify-items: center;
    }
    h2 {
      margin: 0;
      font-family: var(--font-heading);
      font-size: var(--heading-size, clamp(1.25rem, 1rem + 1.5cqi, 2rem));
      line-height: 1.15;
      text-wrap: balance;
    }
    p {
      max-inline-size: 60ch;
      margin: 0;
      color: color-mix(in srgb, currentcolor 78%, transparent);
    }
  `,
  host: { '[class.centred]': 'centred()' },
})
export class BannersHeading {
  readonly heading = input('');
  readonly text = input('');
  readonly centred = input(false, { transform: booleanAttribute });
}
