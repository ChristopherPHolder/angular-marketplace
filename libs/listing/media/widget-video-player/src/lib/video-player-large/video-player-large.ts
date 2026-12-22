import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Video } from '@marketplace/design-system/video';
import { VideoPlayerTrack } from '../video-player-track';

/** As wide as the page, with the name on top. */
@Component({
  selector: 'listing-video-player-large',
  imports: [TextPipe, Video],
  template: `<h2>{{ tracks()[0].title }}</h2>
    <ds-video
      [src]="tracks()[0].address"
      [label]="tracks()[0].title"
      [playLabel]="'Play' | text"
      [pauseLabel]="'Pause' | text"
      cover
    />`,
  styles: `
    :host {
      display: grid;
      margin-inline: calc(50% - 50vw);
    }
    h2 {
      margin: 0;
      padding: calc(var(--space) * 5);
      font: 600 clamp(1.5rem, 5vw, 2.5rem) / 1.2 var(--font-heading);
      text-align: center;
    }
    ds-video {
      display: block;
    }
  `,
})
export class VideoPlayerLarge {
  readonly tracks = input.required<readonly VideoPlayerTrack[]>();
}
