import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { ARTICLE_KIND_OPTIONS } from '@marketplace/entities/article/model';
import {
  ArticleLabel,
  ArticleTitlePipe,
} from '@marketplace/entities/article/ui';
import { ContentTargetingStore } from '@marketplace/personalization/content-targeting/data-access';
import {
  UnseenVariantsOptions,
  readUnseenVariantsOptions,
} from '../unseen-variants-options';

/** Content nobody has been shown. */
@Component({
  selector: 'personalization-unseen-variants-widget',
  imports: [
    ArticleLabel,
    ArticleTitlePipe,
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './unseen-variants-widget.html',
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
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((articles.hasValue() && !articles.value().items.length))`,
  },
})
export class UnseenVariantsWidget {
  private readonly widget = injectWidget<UnseenVariantsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ContentTargetingStore);
  protected readonly options = readUnseenVariantsOptions(this.widget.options);
  protected readonly articles = this.store.list(() => ({
    sort: 'views',
    filters: { status: 'published' },
    pageSize: 60,
  }));
  protected readonly shown = computed(() => {
    const all = this.articles.hasValue()
      ? (this.articles.value()?.items ?? [])
      : [];
    const fitting = all.filter(({ views }) => !views);
    return (fitting.length ? fitting : all).slice(0, this.options.count);
  });
  protected readonly kindOptions = ARTICLE_KIND_OPTIONS;
}
