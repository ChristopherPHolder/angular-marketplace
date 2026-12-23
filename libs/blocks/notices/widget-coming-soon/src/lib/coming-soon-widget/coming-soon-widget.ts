import { Component, DOCUMENT, computed, inject } from '@angular/core';
import { NoticesStore } from '@marketplace/blocks/notices/data-access';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { FileSaver } from '@marketplace/core/documents/util';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Countdown } from '@marketplace/design-system/countdown';
import { Icon } from '@marketplace/design-system/icon';
import { calendarFile } from '@marketplace/toolkit/dates';
import {
  ComingSoonOptions,
  readComingSoonOptions,
} from '../coming-soon-options';

/**
 * What opens soon, how long it takes until then, and an entry for the
 * calendar.
 */
@Component({
  selector: 'blocks-coming-soon-widget',
  imports: [
    BlockHeading,
    Button,
    Countdown,
    DatePipe,
    Icon,
    MarketLink,
    MediaImage,
    TextPipe,
  ],
  templateUrl: './coming-soon-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    .soon {
      position: relative;
      display: grid;
      overflow: hidden;
      min-block-size: max(var(--hero-height, 0px), clamp(30rem, 60cqi, 42rem));
      border-radius: var(--radius);
      background: var(--color-text);
      color: var(--color-background);
    }
    core-media-image {
      position: absolute;
      inset: 0;
    }
    .soon::after {
      content: '';
      position: absolute;
      inset: 0;
      background: color-mix(in srgb, var(--color-text) 78%, transparent);
    }
    .words {
      position: relative;
      z-index: 1;
      display: grid;
      align-content: center;
      justify-items: center;
      gap: calc(var(--space) * 5);
      padding: calc(var(--space) * 12) calc(var(--space) * 4);
      text-align: center;
      --heading-size: clamp(2.25rem, 1rem + 6cqi, 5.5rem);
      --color-text: var(--color-background);
      --color-text-muted: currentcolor;
      --color-surface: color-mix(in srgb, currentcolor 14%, transparent);
      --color-border: color-mix(in srgb, currentcolor 30%, transparent);
    }
    ds-countdown {
      inline-size: min(100%, 26rem);
    }
    .day {
      margin: 0;
      font: 400 1rem var(--font-body);
    }
    .now {
      font: 600 1.5rem var(--font-heading);
    }
  `,
})
export class ComingSoonWidget {
  private readonly widget = injectWidget<ComingSoonOptions>();
  private readonly store = inject(NoticesStore);
  private readonly files = inject(FileSaver);
  private readonly texts = inject(Texts);
  private readonly document = inject(DOCUMENT);
  protected readonly options = readComingSoonOptions(this.widget.options);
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
  protected keep(): void {
    const { title, text, opensAt } = this.options;
    const entry = calendarFile({
      title: this.texts.text(title),
      text: this.texts.text(text),
      startsAt: opensAt,
      address: this.document.location.href,
    });
    this.files.save('calendar.ics', entry, 'text/calendar');
  }
}
