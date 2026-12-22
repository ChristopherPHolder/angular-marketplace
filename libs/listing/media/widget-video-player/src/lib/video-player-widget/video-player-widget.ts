import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Video } from '@marketplace/design-system/video';
import { MediaStore } from '@marketplace/listing/media/data-access';
import {
  VideoPlayerOptions,
  readVideoPlayerOptions,
} from '../video-player-options';
import { VideoPlayerSkeleton } from '../video-player-skeleton/video-player-skeleton';
import { VideoPlayerTrack } from '../video-player-track';

/** The seller’s video. */
@Component({
  selector: 'listing-video-player-widget',
  imports: [EmptyState, ErrorMessage, TextPipe, Video, VideoPlayerSkeleton],
  templateUrl: './video-player-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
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
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !tracks().length))`,
  },
})
export class VideoPlayerWidget {
  private readonly widget = injectWidget<VideoPlayerOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(MediaStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readVideoPlayerOptions(this.widget.options);
  protected readonly listing = this.store.listing(() => this.listingId);
  protected readonly tracks = computed((): readonly VideoPlayerTrack[] => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    return listing?.videoAddress
      ? [{ title: listing.title, address: listing.videoAddress, length: '' }]
      : [];
  });
}
