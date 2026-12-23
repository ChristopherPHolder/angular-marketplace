import { Component, inject } from '@angular/core';
import { SocialPostsStore } from '@marketplace/content/social-posts/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ArticleCard } from '@marketplace/entities/article/ui';
import { NextPostsOptions, readNextPostsOptions } from '../next-posts-options';

/** The pieces to be posted next. */
@Component({
  selector: 'content-next-posts-widget',
  imports: [
    Arrangement,
    ArticleCard,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './next-posts-widget.html',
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
export class NextPostsWidget {
  private readonly widget = injectWidget<NextPostsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SocialPostsStore);
  protected readonly options = readNextPostsOptions(this.widget.options);
  protected readonly articles = this.store.list(() => ({
    sort: '-updatedAt',
    filters: { status: 'scheduled' },
    pageSize: this.options.count,
  }));
}
