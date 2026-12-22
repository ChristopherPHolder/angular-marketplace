import { Component, computed, inject } from '@angular/core';
import { MediaStore } from '@marketplace/blocks/media/data-access';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Link } from '@marketplace/design-system/link';
import {
  AudioBlockOptions,
  readAudioBlockOptions,
} from '../audio-block-options';

/** Something to listen to, such as an episode, a sample or a guided tour. */
@Component({
  selector: 'blocks-audio-block-widget',
  imports: [BlockHeading, Link, MarketLink, MediaImage, TextPipe],
  template: `<div class="episode">
    @if (pictures()[0]; as picture) {
      <core-media-image
        ratio="1"
        [picture]="picture"
        [sizes]="{ phone: '6rem', desktop: '12rem' }"
      />
    }
    <blocks-block-heading [heading]="options.title" [text]="options.text" />
    <div class="play">
      <!-- The browser's own controls work before the page is ready. -->
      <audio
        controls
        preload="none"
        [src]="options.audio"
        [attr.aria-label]="options.title || 'Sound' | text"
      ></audio>
      @if (options.transcript) {
        <a dsLink [coreMarketLink]="options.transcript">{{
          'Read it instead' | text
        }}</a>
      }
    </div>
  </div>`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    .episode {
      display: grid;
      grid-template-columns: 6rem minmax(0, 1fr);
      align-items: center;
      gap: calc(var(--space) * 4);
      padding: calc(var(--space) * 4);
      border-radius: calc(var(--radius) * 1.5);
      background: var(--color-surface);
      color: var(--color-text);
    }
    core-media-image {
      overflow: hidden;
      border-radius: var(--radius);
    }
    .play {
      grid-column: 1 / -1;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3) calc(var(--space) * 5);
    }
    audio {
      flex: 1 1 14rem;
      min-inline-size: 0;
    }
    @container (width >= 40rem) {
      .episode {
        grid-template-columns: 12rem minmax(0, 1fr);
        gap: calc(var(--space) * 4) calc(var(--space) * 8);
        padding: calc(var(--space) * 6);
        --heading-size: 1.75rem;
      }
      core-media-image {
        grid-row: span 2;
      }
      .play {
        grid-column: auto;
      }
    }
  `,
})
export class AudioBlockWidget {
  private readonly widget = injectWidget<AudioBlockOptions>();
  private readonly store = inject(MediaStore);
  protected readonly options = readAudioBlockOptions(this.widget.options);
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
