import { Component, computed, inject } from '@angular/core';
import { HeroesStore } from '@marketplace/blocks/heroes/data-access';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Video } from '@marketplace/design-system/video';
import { VideoHeroOptions, readVideoHeroOptions } from '../video-hero-options';

/**
 * A moving picture to open a page with. For people who like less movement it
 * stands still.
 */
@Component({
  selector: 'blocks-video-hero-widget',
  imports: [BlockHeading, Button, MarketLink, MediaImage, TextPipe, Video],
  templateUrl: './video-hero-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    .hero {
      position: relative;
      overflow: hidden;
      border-radius: var(--radius);
      background: var(--color-text);
      color: var(--color-background);
      display: grid;
      align-items: end;
      min-block-size: max(var(--hero-height, 0px), clamp(26rem, 52cqi, 40rem));
    }
    ds-video,
    core-media-image {
      position: absolute;
      inset: 0;
      border-radius: 0;
    }
    .words {
      position: relative;
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 5);
      padding: 0 clamp(calc(var(--space) * 5), 5cqi, calc(var(--space) * 14))
        calc(var(--space) * 10);
      padding-block-start: calc(var(--space) * 24);
      background: linear-gradient(
        transparent,
        color-mix(in srgb, var(--color-text) 78%, transparent)
          calc(calc(var(--space) * 24) - var(--space))
      );
      pointer-events: none;
      --heading-size: clamp(2.25rem, 1.25rem + 5cqi, 5rem);
    }
    .words > * {
      pointer-events: auto;
    }
  `,
})
export class VideoHeroWidget {
  private readonly widget = injectWidget<VideoHeroOptions>();
  private readonly store = inject(HeroesStore);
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
