import { Component, booleanAttribute, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { anchorOf } from '../anchor-of';

/** What a block starts with. Draws nothing when a market leaves both out. */
@Component({
  selector: 'blocks-block-heading',
  imports: [TextPipe],
  template: `@if (heading()) {
      @if (level() === 1) {
        <h1>{{ heading() | text }}</h1>
      } @else {
        <h2 [id]="anchorOf(heading())">{{ heading() | text }}</h2>
      }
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
    h1,
    h2 {
      margin: 0;
      scroll-margin-block-start: calc(var(--frame-top, 0px) + var(--space) * 6);
      font-family: var(--font-heading);
      font-size: var(--heading-size, clamp(1.25rem, 1rem + 1.5cqi, 2rem));
      line-height: var(--heading-leading, 1.15);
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
export class BlockHeading {
  readonly heading = input('');
  readonly text = input('');
  /** What a page opens with is its title, so there it is 1. */
  readonly level = input<1 | 2>(2);
  readonly centred = input(false, { transform: booleanAttribute });

  protected readonly anchorOf = anchorOf;
}
