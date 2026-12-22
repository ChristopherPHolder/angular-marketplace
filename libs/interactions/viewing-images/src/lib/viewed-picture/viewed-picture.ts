import { Directive, computed, inject } from '@angular/core';
import { Viewing } from '../viewing/viewing';

/**
 * The picture inside `[interactionViewing]`. It grows within its own space, so
 * it never covers what is around it, and follows a finger that pulls it away.
 */
@Directive({
  selector: '[interactionViewedPicture]',
  host: {
    '[style.transform]': 'transform()',
    '[style.transform-origin]': 'origin()',
    '[style.clip-path]': 'clip()',
    '[style.translate]': "pulled() ? '0 ' + pulled() + 'px' : null",
  },
})
export class ViewedPicture {
  private readonly viewing = inject(Viewing);

  protected readonly pulled = this.viewing.pulled;
  private readonly zoom = computed(() => {
    const zoom = this.viewing.zoom();
    return zoom.scale > 1 && !this.viewing.magnifies() ? zoom : undefined;
  });
  protected readonly transform = computed(() => {
    const zoom = this.zoom();
    return zoom ? `scale(${zoom.scale})` : null;
  });
  protected readonly origin = computed(() => {
    const zoom = this.zoom();
    return zoom ? `${zoom.x}% ${zoom.y}%` : null;
  });
  /** Cuts off exactly what sticks out of the space it had. */
  protected readonly clip = computed(() => {
    const zoom = this.zoom();
    if (!zoom) return null;
    const outside = 1 - 1 / zoom.scale;
    const [top, left] = [zoom.y * outside, zoom.x * outside];
    const [bottom, right] = [100 * outside - top, 100 * outside - left];
    return `inset(${top}% ${right}% ${bottom}% ${left}%)`;
  });
}
