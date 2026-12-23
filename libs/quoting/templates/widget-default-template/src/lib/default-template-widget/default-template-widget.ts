import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DocumentRow } from '@marketplace/entities/document/ui';
import { TemplatesStore } from '@marketplace/quoting/templates/data-access';
import {
  DefaultTemplateOptions,
  readDefaultTemplateOptions,
} from '../default-template-options';

/** The wording an offer starts from. */
@Component({
  selector: 'quoting-default-template-widget',
  imports: [
    Arrangement,
    DocumentRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './default-template-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((documents.hasValue() && !documents.value().items.length))`,
  },
})
export class DefaultTemplateWidget {
  private readonly widget = injectWidget<DefaultTemplateOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TemplatesStore);
  protected readonly options = readDefaultTemplateOptions(this.widget.options);
  protected readonly documents = this.store.list(() => ({
    sort: '-updatedAt',
    filters: { status: 'final' },
    pageSize: this.options.count,
  }));
}
