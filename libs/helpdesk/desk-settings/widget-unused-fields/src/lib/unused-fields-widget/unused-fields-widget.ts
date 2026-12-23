import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { FormRow } from '@marketplace/entities/form/ui';
import { DeskSettingsStore } from '@marketplace/helpdesk/desk-settings/data-access';
import {
  UnusedFieldsOptions,
  readUnusedFieldsOptions,
} from '../unused-fields-options';

/** Forms that were closed and can be tidied away. */
@Component({
  selector: 'helpdesk-unused-fields-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    FormRow,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './unused-fields-widget.html',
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
export class UnusedFieldsWidget {
  private readonly widget = injectWidget<UnusedFieldsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DeskSettingsStore);
  protected readonly options = readUnusedFieldsOptions(this.widget.options);
  protected readonly forms = this.store.forms(() => ({
    sort: '-updatedAt',
    filters: { status: 'closed' },
    pageSize: this.options.count,
  }));
}
