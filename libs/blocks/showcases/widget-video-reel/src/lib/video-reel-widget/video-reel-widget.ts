import { Component, computed, inject } from '@angular/core';
import { ShowcasesStore } from '@marketplace/blocks/showcases/data-access';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { VideoReelHorizontal } from '../video-reel-horizontal/video-reel-horizontal';
import { VideoReelOptions, readVideoReelOptions } from '../video-reel-options';
import { VideoReelVertical } from '../video-reel-vertical/video-reel-vertical';

/** Short videos of things for sale. */
@Component({
  selector: 'blocks-video-reel-widget',
  imports: [VideoReelHorizontal, VideoReelVertical, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="listings"
      [isEmpty]="!filmed().length"
      empty="There are no videos yet"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t load the listings"
      like="picture"
    >
      <ng-template>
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
      </ng-template>
    </core-widget-frame>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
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
