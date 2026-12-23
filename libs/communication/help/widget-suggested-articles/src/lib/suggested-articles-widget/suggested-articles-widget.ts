import { Component, inject } from '@angular/core';
import { HelpStore } from '@marketplace/communication/help/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { GuideCard } from '@marketplace/entities/guide/ui';
import {
  SuggestedArticlesOptions,
  readSuggestedArticlesOptions,
} from '../suggested-articles-options';

/** What others read most when they need help. */
@Component({
  selector: 'communication-suggested-articles-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    GuideCard,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './suggested-articles-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((guides.hasValue() && !guides.value().items.length))`,
  },
})
export class SuggestedArticlesWidget {
  private readonly widget = injectWidget<SuggestedArticlesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HelpStore);
  protected readonly options = readSuggestedArticlesOptions(
    this.widget.options,
  );
  protected readonly guides = this.store.list(() => ({
    sort: '-views',
    filters: { status: 'published' },
    pageSize: this.options.count,
  }));
}
