import { Component, computed, inject } from '@angular/core';
import { HeroesStore } from '@marketplace/blocks/heroes/data-access';
import { Picture } from '@marketplace/core/media/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { VideoHeroBackground } from '../video-hero-background/video-hero-background';
import { VideoHeroFramed } from '../video-hero-framed/video-hero-framed';
import { VideoHeroLoopWithText } from '../video-hero-loop-with-text/video-hero-loop-with-text';
import { VideoHeroOptions, readVideoHeroOptions } from '../video-hero-options';

/**
 * A moving picture to open a page with. For people who like less movement it
 * stands still.
 */
@Component({
  selector: 'blocks-video-hero-widget',
  imports: [VideoHeroBackground, VideoHeroFramed, VideoHeroLoopWithText],
  template: `@switch (design) {
    @case ('framed') {
      <blocks-video-hero-framed [options]="options" [pictures]="pictures()" />
    }
    @case ('loop-with-text') {
      <blocks-video-hero-loop-with-text
        [options]="options"
        [pictures]="pictures()"
      />
    }
    @default {
      <blocks-video-hero-background
        [options]="options"
        [pictures]="pictures()"
      />
    }
  }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
})
export class VideoHeroWidget {
  private readonly widget = injectWidget<VideoHeroOptions>();
  private readonly store = inject(HeroesStore);
  protected readonly design = this.widget.design ?? 'background';
  protected readonly options = readVideoHeroOptions(this.widget.options);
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
