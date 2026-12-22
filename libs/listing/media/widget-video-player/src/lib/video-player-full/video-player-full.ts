import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Video } from '@marketplace/design-system/video';
import { VideoPlayerTrack } from '../video-player-track';

/** Each with its name below it. */
@Component({
  selector: 'listing-video-player-full',
  imports: [TextPipe, Video],
  template: `<div class="tracks">
    @for (track of tracks(); track track.address) {
      <figure>
        <ds-video
          [src]="track.address"
          [label]="track.title"
          [playLabel]="'Play' | text"
          [pauseLabel]="'Pause' | text"
        />
        <figcaption>
          {{ track.title }} <small>{{ track.length }}</small>
        </figcaption>
      </figure>
    }
  </div>`,
  styles: `
    .tracks {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
      gap: calc(var(--space) * 4);
    }
    figure {
      margin: 0;
    }
    figcaption {
      display: flex;
      justify-content: space-between;
      margin-block-start: calc(var(--space) * 2);
      font-weight: 600;
    }
    small {
      color: var(--color-text-muted);
      font-weight: 400;
    }
    ds-video {
      display: block;
      overflow: hidden;
      border-radius: var(--radius);
    }
  `,
})
export class VideoPlayerFull {
  readonly tracks = input.required<readonly VideoPlayerTrack[]>();
}
