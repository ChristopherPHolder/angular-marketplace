import { Component, inject } from '@angular/core';
import { CalendarStore } from '@marketplace/content/calendar/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ArticleCard } from '@marketplace/entities/article/ui';
import {
  PublishedThisWeekOptions,
  readPublishedThisWeekOptions,
} from '../published-this-week-options';

/** What went out lately. */
@Component({
  selector: 'content-published-this-week-widget',
  imports: [
    Arrangement,
    ArticleCard,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './published-this-week-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((articles.hasValue() && !articles.value().items.length))`,
  },
})
export class PublishedThisWeekWidget {
  private readonly widget = injectWidget<PublishedThisWeekOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CalendarStore);
  protected readonly options = readPublishedThisWeekOptions(
    this.widget.options,
  );
  protected readonly articles = this.store.list(() => ({
    sort: '-publishedAt',
    filters: { status: 'published' },
    pageSize: this.options.count,
  }));
}
