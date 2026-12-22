import { Component, computed, inject } from '@angular/core';
import { MediaStore } from '@marketplace/blocks/media/data-access';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Picture } from '@marketplace/core/media/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Video } from '@marketplace/design-system/video';
import {
  VideoBlockOptions,
  readVideoBlockOptions,
} from '../video-block-options';

/** A video to play, with its title and a few words beside it. */
@Component({
  selector: 'blocks-video-block-widget',
  imports: [BlockHeading, TextPipe, Video],
  template: `<div class="video">
    <ds-video
      cover
      [src]="options.video"
      [poster]="pictures()[0]?.src"
      [label]="options.title || 'Video' | text"
      [playLabel]="'Play' | text"
    />
    <blocks-block-heading [heading]="options.title" [text]="options.text" />
  </div>`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    .video {
      display: grid;
      gap: calc(var(--space) * 4) calc(var(--space) * 10);
      color: var(--color-text);
      --heading-size: clamp(1.375rem, 1rem + 2cqi, 2.25rem);
    }
    ds-video {
      overflow: hidden;
      border-radius: calc(var(--radius) * 1.5);
    }
    @container (width >= 56rem) {
      .video:has(h2, p) {
        grid-template-columns: 2fr 1fr;
        align-items: center;
      }
    }
  `,
})
export class VideoBlockWidget {
  private readonly widget = injectWidget<VideoBlockOptions>();
  private readonly store = inject(MediaStore);
  protected readonly options = readVideoBlockOptions(this.widget.options);
  private readonly newestPage = this.store.listings(() =>
    this.options.pictures.length
      ? undefined
      : { filters: { status: 'live' }, sort: '-publishedAt', pageSize: 1 },
  );
  protected readonly newest = computed(() =>
    this.newestPage.hasValue() ? (this.newestPage.value()?.items ?? []) : [],
  );
  /** The market's own, or else those of the newest listings. */
  protected readonly pictures = computed((): readonly Picture[] =>
    this.options.pictures.length
      ? this.options.pictures.map(({ address, shows }) => ({
          src: address,
          alt: shows,
          width: 1600,
          height: 1200,
        }))
      : this.newest().flatMap(({ pictures }) => pictures.slice(0, 1)),
  );
}
