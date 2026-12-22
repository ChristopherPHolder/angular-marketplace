import { Component, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';
import { Icon } from '@marketplace/design-system/icon';
import { Video } from '@marketplace/design-system/video';
import { VideoPlayerTrack } from '../video-player-track';

/** A button, which opens it on top of the page. */
@Component({
  selector: 'listing-video-player-compact',
  imports: [Button, Dialog, Icon, TextPipe, Video],
  template: `<button
      type="button"
      dsButton
      variant="secondary"
      (click)="isOpen.set(true)"
    >
      <ds-icon name="play" />
      {{ tracks()[0].title }}
    </button>
    <ds-dialog
      size="large"
      [heading]="tracks()[0].title"
      [closeLabel]="'Close' | text"
      [(open)]="isOpen"
    >
      @if (isOpen()) {
        @for (track of tracks(); track track.address) {
          <ds-video
            [src]="track.address"
            [label]="track.title"
            [playLabel]="'Play' | text"
            [pauseLabel]="'Pause' | text"
          />
        }
      }
    </ds-dialog>`,
  styles: `
    ds-video {
      display: block;
      overflow: hidden;
      border-radius: var(--radius);
    }
  `,
})
export class VideoPlayerCompact {
  readonly tracks = input.required<readonly VideoPlayerTrack[]>();

  protected readonly isOpen = signal(false);
}
