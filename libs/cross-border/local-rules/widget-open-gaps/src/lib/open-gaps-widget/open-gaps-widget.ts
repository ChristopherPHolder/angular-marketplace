import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { LocalRulesStore } from '@marketplace/cross-border/local-rules/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PolicyRow } from '@marketplace/entities/policy/ui';
import { OpenGapsOptions, readOpenGapsOptions } from '../open-gaps-options';

/** Local rules we do not meet yet. */
@Component({
  selector: 'cross-border-open-gaps-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    PolicyRow,
    TextPipe,
  ],
  templateUrl: './open-gaps-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((policies.hasValue() && !policies.value().items.length))`,
  },
})
export class OpenGapsWidget {
  private readonly widget = injectWidget<OpenGapsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LocalRulesStore);
  protected readonly options = readOpenGapsOptions(this.widget.options);
  protected readonly policies = this.store.list(() => ({
    sort: 'effectiveAt',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
}
