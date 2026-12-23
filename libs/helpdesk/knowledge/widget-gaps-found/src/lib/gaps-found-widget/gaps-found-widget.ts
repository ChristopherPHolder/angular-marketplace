import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ArticleRow } from '@marketplace/entities/article/ui';
import { KnowledgeStore } from '@marketplace/helpdesk/knowledge/data-access';
import { GapsFoundOptions, readGapsFoundOptions } from '../gaps-found-options';

/** Drafts that answer questions customers keep asking. */
@Component({
  selector: 'helpdesk-gaps-found-widget',
  imports: [
    Arrangement,
    ArticleRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './gaps-found-widget.html',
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
export class GapsFoundWidget {
  private readonly widget = injectWidget<GapsFoundOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(KnowledgeStore);
  protected readonly options = readGapsFoundOptions(this.widget.options);
  protected readonly articles = this.store.list(() => ({
    sort: 'updatedAt',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
}
