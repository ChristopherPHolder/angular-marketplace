import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { LiveShowCard } from '@marketplace/entities/live-show/ui';
import { HomeStore } from '@marketplace/live/home/data-access';
import { LiveNowOptions, readLiveNowOptions } from '../live-now-options';

/** The shows that are running. */
@Component({
  selector: 'live-live-now-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LiveShowCard,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './live-now-widget.html',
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
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((liveShows.hasValue() && !liveShows.value().items.length))`,
  },
})
export class LiveNowWidget {
  private readonly widget = injectWidget<LiveNowOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readLiveNowOptions(this.widget.options);
  protected readonly liveShows = this.store.list(() => ({
    sort: '-startsAt',
    filters: { status: 'live' },
    pageSize: this.options.count,
  }));
}
