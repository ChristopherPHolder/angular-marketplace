import { Component, inject, signal } from '@angular/core';
import { BannersStore } from '@marketplace/blocks/banners/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import {
  AnnouncementStripOptions,
  readAnnouncementStripOptions,
} from '../announcement-strip-options';
import { AnnouncementStripRotating } from '../announcement-strip-rotating/announcement-strip-rotating';
import { AnnouncementStripSingleLine } from '../announcement-strip-single-line/announcement-strip-single-line';
import { AnnouncementStripSkeleton } from '../announcement-strip-skeleton/announcement-strip-skeleton';
import { AnnouncementStripWithButtons } from '../announcement-strip-with-buttons/announcement-strip-with-buttons';
import { AnnouncementStripWithCountdown } from '../announcement-strip-with-countdown/announcement-strip-with-countdown';

/** A band for the news of the day: the promotions that run right now. */
@Component({
  selector: 'blocks-announcement-strip-widget',
  imports: [
    AnnouncementStripRotating,
    AnnouncementStripSingleLine,
    AnnouncementStripSkeleton,
    AnnouncementStripWithButtons,
    AnnouncementStripWithCountdown,
    EmptyState,
    ErrorMessage,
    TextPipe,
  ],
  templateUrl: './announcement-strip-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((promotions.hasValue() && !promotions.value().items.length))`,
  },
})
export class AnnouncementStripWidget {
  private readonly widget = injectWidget<AnnouncementStripOptions>();
  private readonly store = inject(BannersStore);
  protected readonly design = this.widget.design ?? 'single-line';
  protected readonly options = readAnnouncementStripOptions(
    this.widget.options,
  );
  protected readonly promotions = this.store.promotions(() => ({
    filters: { status: 'active' },
    sort: 'endsAt',
    pageSize: this.options.count,
  }));
  protected readonly isClosed = signal(false);
}
