import { Component, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Video } from '@marketplace/design-system/video';
import { VideoPlayerTrack } from '../video-player-track';

/** What is playing on one side, the list of all on the other. */
@Component({
  selector: 'listing-video-player-playlist',
  imports: [TextPipe, Video],
  template: `<div class="list">
    @let playing = tracks()[index()];
    <div>
      <ds-video
        [src]="playing.address"
        [label]="playing.title"
        [playLabel]="'Play' | text"
        [pauseLabel]="'Pause' | text"
      />
    </div>
    <ol>
      @for (track of tracks(); track track.address) {
        <li>
          <button
            type="button"
            [attr.aria-current]="$index === index() || null"
            (click)="index.set($index)"
          >
            <span>{{ track.title }}</span>
            <small>{{ track.length }}</small>
          </button>
        </li>
      }
    </ol>
  </div>`,
  styles: `
    ol {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .list {
      display: grid;
      gap: calc(var(--space) * 4);
    }
    @container (width >= 40rem) {
      .list {
        grid-template-columns: 2fr 1fr;
      }
    }
    li button {
      display: flex;
      justify-content: space-between;
      gap: calc(var(--space) * 3);
      inline-size: 100%;
      min-block-size: 44px;
      padding: calc(var(--space) * 2) calc(var(--space) * 3);
      border: 0;
      border-radius: var(--radius);
      background: none;
      color: inherit;
      font: inherit;
      text-align: start;
      cursor: pointer;
    }
    [aria-current] {
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      font-weight: 600;
    }
    small {
      color: var(--color-text-muted);
    }
    ds-video {
      display: block;
      overflow: hidden;
      border-radius: var(--radius);
    }
  `,
})
export class VideoPlayerPlaylist {
  readonly tracks = input.required<readonly VideoPlayerTrack[]>();

  protected readonly index = signal(0);
}
