import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ArticleCard } from '@marketplace/entities/article/ui';
import { ContentTargetingStore } from '@marketplace/personalization/content-targeting/data-access';
import {
  WinningVariantOptions,
  readWinningVariantOptions,
} from '../winning-variant-options';

/** The targeted content people read most. */
@Component({
  selector: 'personalization-winning-variant-widget',
  imports: [
    Arrangement,
    ArticleCard,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './winning-variant-widget.html',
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
export class WinningVariantWidget {
  private readonly widget = injectWidget<WinningVariantOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ContentTargetingStore);
  protected readonly options = readWinningVariantOptions(this.widget.options);
  protected readonly articles = this.store.list(() => ({
    sort: '-views',
    filters: { status: 'published' },
    pageSize: this.options.count,
  }));
}
