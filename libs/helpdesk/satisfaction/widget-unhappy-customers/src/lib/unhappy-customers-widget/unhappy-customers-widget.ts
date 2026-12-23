import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { FormRow } from '@marketplace/entities/form/ui';
import { SatisfactionStore } from '@marketplace/helpdesk/satisfaction/data-access';
import {
  UnhappyCustomersOptions,
  readUnhappyCustomersOptions,
} from '../unhappy-customers-options';

/** Surveys that still collect answers. */
@Component({
  selector: 'helpdesk-unhappy-customers-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    FormRow,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './unhappy-customers-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((forms.hasValue() && !forms.value().items.length))`,
  },
})
export class UnhappyCustomersWidget {
  private readonly widget = injectWidget<UnhappyCustomersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SatisfactionStore);
  protected readonly options = readUnhappyCustomersOptions(this.widget.options);
  protected readonly forms = this.store.list(() => ({
    sort: '-updatedAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
