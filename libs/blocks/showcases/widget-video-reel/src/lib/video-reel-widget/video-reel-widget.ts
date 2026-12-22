import { Component, computed, inject } from '@angular/core';
import { ShowcasesStore } from '@marketplace/blocks/showcases/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { VideoReelHorizontal } from '../video-reel-horizontal/video-reel-horizontal';
import { VideoReelOptions, readVideoReelOptions } from '../video-reel-options';
import { VideoReelVertical } from '../video-reel-vertical/video-reel-vertical';

/** Short videos of things for sale. */
@Component({
  selector: 'blocks-video-reel-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
    VideoReelHorizontal,
    VideoReelVertical,
  ],
  template: `@if (listings.hasValue()) {
      @if (!filmed().length) {
        <ds-empty-state
          [heading]="'There are no videos yet' | text"
          [level]="3"
        />
      } @else {
        @switch (design) {
          @case ('horizontal') {
            <blocks-video-reel-horizontal
              [options]="options"
              [listings]="filmed()"
            />
          }
          @default {
            <blocks-video-reel-vertical
              [options]="options"
              [listings]="filmed()"
            />
          }
        }
      }
    } @else if (listings.error()) {
      <core-error-message
        message="We couldn’t load the listings"
        (retry)="listings.reload()"
      />
    } @else {
      <ds-loading-state like="picture" [label]="'Loading' | text" />
    }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((listings.hasValue() && !filmed().length))`,
  },
})
export class VideoReelWidget {
  private readonly widget = injectWidget<VideoReelOptions>();
  private readonly store = inject(ShowcasesStore);
  protected readonly design = this.widget.design ?? 'vertical';
  protected readonly options = readVideoReelOptions(this.widget.options);
  protected readonly listings = this.store.listings(() => ({
    filters: { status: 'live' },
    sort: '-publishedAt',
    pageSize: 48,
  }));
  /** The newest ones that have a video. */
  protected readonly filmed = computed(() =>
    (this.listings.hasValue() ? this.listings.value().items : [])
      .filter(({ videoAddress }) => videoAddress)
      .slice(0, this.options.count),
  );
}
