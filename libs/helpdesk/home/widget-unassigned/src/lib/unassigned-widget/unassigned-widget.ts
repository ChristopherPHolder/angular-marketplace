import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CaseRow } from '@marketplace/entities/case/ui';
import { HomeStore } from '@marketplace/helpdesk/home/data-access';
import {
  UnassignedOptions,
  readUnassignedOptions,
} from '../unassigned-options';

/** New cases that nobody took on yet. */
@Component({
  selector: 'helpdesk-unassigned-widget',
  imports: [
    Arrangement,
    CaseRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './unassigned-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((cases.hasValue() && !cases.value().items.length))`,
  },
})
export class UnassignedWidget {
  private readonly widget = injectWidget<UnassignedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readUnassignedOptions(this.widget.options);
  protected readonly cases = this.store.list(() => ({
    sort: 'openedAt',
    filters: { status: 'new' },
    pageSize: this.options.count,
  }));
}
