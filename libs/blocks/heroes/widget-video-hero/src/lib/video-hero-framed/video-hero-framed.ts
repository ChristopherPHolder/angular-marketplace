import { Component, input } from '@angular/core';
import { HeroesAction, HeroesHeading } from '@marketplace/blocks/heroes/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { Video } from '@marketplace/design-system/video';
import { VideoHeroOptions } from '../video-hero-options';

/**
 * A strip of film with the video in its middle picture, to play with sound.
 */
@Component({
  selector: 'blocks-video-hero-framed',
  imports: [HeroesAction, HeroesHeading, MediaImage, TextPipe, Video],
  templateUrl: './video-hero-framed.html',
  styles: `
    .hero {
      display: grid;
      gap: calc(var(--space) * 8);
      overflow: hidden;
      color: var(--color-text);
    }
    .words {
      display: flex;
      flex-wrap: wrap;
      align-items: end;
      justify-content: space-between;
      gap: calc(var(--space) * 5);
      --heading-size: clamp(2.25rem, 1.25rem + 5cqi, 5rem);
    }
    .film {
      --hole: calc(var(--space) * 3);
      display: grid;
      grid-template-columns: 1fr min(82cqi, 58rem) 1fr;
      gap: calc(var(--space) * 3);
      padding-block: calc(var(--space) * 8);
      background: var(--color-text);
    }
    .film {
      position: relative;
    }
    .film::before,
    .film::after {
      position: absolute;
      inset-inline: 0;
      block-size: calc(var(--space) * 3);
      background: repeating-linear-gradient(
        90deg,
        transparent 0 calc(var(--space) * 3),
        var(--color-background) calc(var(--space) * 3) calc(var(--space) * 8),
        transparent calc(var(--space) * 8) calc(var(--space) * 11)
      );
      content: '';
    }
    .film::before {
      inset-block-start: calc(var(--space) * 2.5);
    }
    .film::after {
      inset-block-end: calc(var(--space) * 2.5);
    }
    .frame {
      overflow: hidden;
      border-radius: calc(var(--space) * 1);
      opacity: 0.45;
    }
    core-media-image {
      block-size: 100%;
    }
    ds-video {
      border-radius: calc(var(--space) * 1);
    }
  `,
})
export class VideoHeroFramed {
  readonly options = input.required<VideoHeroOptions>();
  readonly pictures = input.required<readonly Picture[]>();
}
