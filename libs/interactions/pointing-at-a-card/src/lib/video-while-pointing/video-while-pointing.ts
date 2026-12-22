import {
  Directive,
  ElementRef,
  afterRenderEffect,
  computed,
  inject,
} from '@angular/core';
import { Movement } from '@marketplace/core/motion/ui';
import { Pointing } from '../pointing/pointing';

/**
 * The video of a card, inside `[interactionPointing]`. It plays without sound
 * while somebody points at the card, and loads nothing before that. For people
 * who asked for less movement the picture in `poster` stays.
 *
 * ```html
 * <video interactionVideoWhilePointing [src]="listing.video" [poster]="listing.image"></video>
 * ```
 */
@Directive({
  selector: 'video[interactionVideoWhilePointing]',
  hostDirectives: [Movement],
  host: {
    preload: 'none',
    playsinline: '',
    loop: '',
    // As an attribute it only counts for videos the browser parses itself.
    '[muted]': 'true',
  },
})
export class VideoWhilePointing {
  constructor() {
    const pointing = inject(Pointing);
    const movement = inject(Movement, { self: true });
    const video =
      inject<ElementRef<HTMLVideoElement>>(ElementRef).nativeElement;
    const isPlaying = computed(() => pointing.effect() === 'play-video');

    afterRenderEffect((onCleanup) => {
      if (!isPlaying() || !movement.duration()) return;
      // Refused while saving power, for example. The poster is fine then.
      video.play().catch(() => undefined);
      onCleanup(() => {
        video.pause();
        video.currentTime = 0;
      });
    });
  }
}
