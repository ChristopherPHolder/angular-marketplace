import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Video } from '@marketplace/design-system/video';
import {
  MediaAsset,
  clippedAddress,
} from '@marketplace/entities/media-asset/model';

/** Shows a file, whatever kind it is. */
@Component({
  selector: 'content-media-player',
  imports: [Icon, MediaImage, TextPipe, Video],
  template: `
    @let one = file();
    @switch (one.kind) {
      @case ('image') {
        @if (one.picture; as picture) {
          <core-media-image
            whole
            priority
            [picture]="picture"
            [sizes]="{ phone: '100vw', desktop: '50vw' }"
          />
        }
      }
      @case ('video') {
        <ds-video
          [src]="address()"
          [label]="one.alt || one.name"
          [playLabel]="'Play' | text"
          [pauseLabel]="'Pause' | text"
          [poster]="one.picture?.src"
        />
      }
      @case ('audio') {
        <audio controls [src]="address()" [attr.aria-label]="one.name"></audio>
      }
      @default {
        <a [href]="one.address" target="_blank" rel="noopener">
          <ds-icon name="file" [size]="36" />
          {{ 'Open {name}' | text: { name: one.name } }}
        </a>
      }
    }
  `,
  styles: `
    :host {
      display: grid;
      place-items: center;
      min-block-size: 12rem;
      overflow: clip;
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
    }

    core-media-image,
    ds-video {
      inline-size: 100%;
      max-block-size: 34rem;
    }

    audio {
      inline-size: min(100%, 28rem);
    }

    a {
      display: grid;
      justify-items: center;
      gap: calc(var(--space) * 2);
      padding: calc(var(--space) * 5);
    }
  `,
})
export class MediaPlayer {
  readonly file = input.required<MediaAsset>();
  protected readonly address = computed(() => clippedAddress(this.file()));
}
