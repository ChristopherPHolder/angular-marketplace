import { Component, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Video } from '@marketplace/design-system/video';
import { VideoPlayerTrack } from '../video-player-track';

/** One line with a button to play, for beside a text. */
@Component({
  selector: 'listing-video-player-bar',
  imports: [Button, Icon, TextPipe, Video],
  template: `<div class="bar">
      <button
        type="button"
        dsButton
        iconOnly
        [attr.aria-label]="(isPlaying() ? 'Close' : 'Play') | text"
        [attr.aria-expanded]="isPlaying()"
        (click)="isPlaying.set(!isPlaying())"
      >
        <ds-icon [name]="isPlaying() ? 'close' : 'play'" />
      </button>
      <strong>{{ tracks()[0].title }}</strong>
      <small>{{ tracks()[0].length }}</small>
    </div>
    @if (isPlaying()) {
      <ds-video
        [src]="tracks()[0].address"
        [label]="tracks()[0].title"
        [playLabel]="'Play' | text"
        [pauseLabel]="'Pause' | text"
      />
    }`,
  styles: `
    .bar {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 3);
      padding: calc(var(--space) * 2) calc(var(--space) * 3);
      border-radius: 99px;
      background: var(--color-surface);
      box-shadow: var(--shadow);
    }
    strong {
      flex: 1;
    }
    small {
      color: var(--color-text-muted);
    }
    ds-video {
      display: block;
      overflow: hidden;
      border-radius: var(--radius);
    }
    ds-video {
      margin-block-start: calc(var(--space) * 3);
    }
  `,
})
export class VideoPlayerBar {
  readonly tracks = input.required<readonly VideoPlayerTrack[]>();

  protected readonly isPlaying = signal(false);
}
