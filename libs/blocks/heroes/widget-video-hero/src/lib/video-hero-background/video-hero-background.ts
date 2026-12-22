import { Component, input } from '@angular/core';
import { HeroesAction, HeroesHeading } from '@marketplace/blocks/heroes/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Picture } from '@marketplace/core/media/util';
import { Video } from '@marketplace/design-system/video';
import { VideoHeroOptions } from '../video-hero-options';

/** The video from edge to edge, with the words in the middle of it. */
@Component({
  selector: 'blocks-video-hero-background',
  imports: [HeroesAction, HeroesHeading, TextPipe, Video],
  template: `<div class="hero">
    <ds-video
      cover
      [src]="options().video"
      [poster]="pictures()[0]?.src"
      [label]="options().title | text"
      [playLabel]="'Play' | text"
      [pauseLabel]="'Pause' | text"
      ambient
      ratio="auto"
    />
    <div class="words">
      <blocks-heroes-heading
        [heading]="options().title"
        [text]="options().text"
      />
      <blocks-heroes-action
        variant="secondary"
        [label]="options().label"
        [link]="options().link"
      />
    </div>
  </div>`,
  styles: `
    .hero {
      position: relative;
      overflow: hidden;
      border-radius: var(--radius);
      background: var(--color-text);
      color: var(--color-background);
      display: grid;
      align-items: end;
      min-block-size: clamp(26rem, 52cqi, 40rem);
    }
    ds-video {
      position: absolute;
      inset: 0;
      border-radius: 0;
    }
    .words {
      position: relative;
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 5);
      padding: calc(var(--space) * 24)
        clamp(calc(var(--space) * 5), 5cqi, calc(var(--space) * 14))
        calc(var(--space) * 10);
      background: linear-gradient(
        transparent,
        color-mix(in srgb, var(--color-text) 78%, transparent) 70%
      );
      pointer-events: none;
      --heading-size: clamp(2.25rem, 1.25rem + 5cqi, 5rem);
    }
    .words > * {
      pointer-events: auto;
    }
  `,
})
export class VideoHeroBackground {
  readonly options = input.required<VideoHeroOptions>();
  readonly pictures = input.required<readonly Picture[]>();
}
