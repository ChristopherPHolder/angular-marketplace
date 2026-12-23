import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MessageTemplateCard } from '@marketplace/entities/message-template/ui';
import { NewslettersStore } from '@marketplace/marketing/newsletters/data-access';
import {
  NewsletterResultOptions,
  readNewsletterResultOptions,
} from '../newsletter-result-options';

/** The newsletters that went out lately. */
@Component({
  selector: 'marketing-newsletter-result-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MessageTemplateCard,
    TextPipe,
  ],
  templateUrl: './newsletter-result-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((messageTemplates.hasValue() && !messageTemplates.value().items.length))`,
  },
})
export class NewsletterResultWidget {
  private readonly widget = injectWidget<NewsletterResultOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(NewslettersStore);
  protected readonly options = readNewsletterResultOptions(this.widget.options);
  protected readonly messageTemplates = this.store.list(() => ({
    sort: '-updatedAt',
    pageSize: this.options.count,
  }));
}
