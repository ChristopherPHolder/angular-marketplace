import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ReleaseRow } from '@marketplace/entities/release/ui';
import { HomeStore } from '@marketplace/rules-engine/home/data-access';
import {
  ErrorsInRulesOptions,
  readErrorsInRulesOptions,
} from '../errors-in-rules-options';

/** Releases of rules that had to be taken back. */
@Component({
  selector: 'rules-engine-errors-in-rules-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    ReleaseRow,
    TextPipe,
  ],
  templateUrl: './errors-in-rules-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((releases.hasValue() && !releases.value().items.length))`,
  },
})
export class ErrorsInRulesWidget {
  private readonly widget = injectWidget<ErrorsInRulesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readErrorsInRulesOptions(this.widget.options);
  protected readonly releases = this.store.releases(() => ({
    sort: '-plannedAt',
    filters: { status: 'rolled-back' },
    pageSize: this.options.count,
  }));
}
