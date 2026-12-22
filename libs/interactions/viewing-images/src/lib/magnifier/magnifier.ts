import { Directive, computed, inject, input } from '@angular/core';
import { Viewing } from '../viewing/viewing';

/** In pixels. */
const SIZE = 160;

/**
 * The round glass that follows the mouse, when the market chose a magnifier.
 * An empty element inside `[interactionViewing]`, which needs a `position`:
 * `<span [interactionMagnifier]="photo.large"></span>`.
 */
@Directive({
  selector: '[interactionMagnifier]',
  host: {
    'aria-hidden': 'true',
    '[style]': 'look()',
  },
})
export class Magnifier {
  private readonly viewing = inject(Viewing);

  /** The address of the large picture. */
  readonly interactionMagnifier = input.required<string>();

  protected readonly look = computed((): Record<string, string> => {
    // Not loaded before somebody uses it.
    if (!this.viewing.magnifies()) return { display: 'none' };
    const { scale, x, y } = this.viewing.zoom();
    const { width, height } = this.viewing.space();
    const [wide, high] = [width * scale, height * scale];
    // What is under the mouse goes in the middle of the glass.
    const left = SIZE / 2 - (x / 100) * wide;
    const top = SIZE / 2 - (y / 100) * high;
    return {
      display: 'block',
      position: 'absolute',
      left: `${x}%`,
      top: `${y}%`,
      width: `${SIZE}px`,
      height: `${SIZE}px`,
      translate: '-50% -50%',
      'pointer-events': 'none',
      'border-radius': '50%',
      'box-shadow': 'var(--shadow), 0 0 0 1px var(--color-border)',
      'background-image': `url(${JSON.stringify(this.interactionMagnifier())})`,
      'background-color': 'var(--color-surface)',
      'background-repeat': 'no-repeat',
      'background-position': `${left}px ${top}px`,
      'background-size': `${wide}px ${high}px`,
    };
  });
}
