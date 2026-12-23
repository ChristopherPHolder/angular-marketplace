import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { API_KEY_MODE_OPTIONS } from '@marketplace/entities/api-key/model';
import { ApiKeyLabel, ApiKeyTitlePipe } from '@marketplace/entities/api-key/ui';
import { ApiUsageStore } from '@marketplace/integrations/api-usage/data-access';
import { NearQuotaOptions, readNearQuotaOptions } from '../near-quota-options';

/** Keys that use much of what they are allowed. */
@Component({
  selector: 'integrations-near-quota-widget',
  imports: [
    ApiKeyLabel,
    ApiKeyTitlePipe,
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './near-quota-widget.html',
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
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((apiKeys.hasValue() && !apiKeys.value().items.length))`,
  },
})
export class NearQuotaWidget {
  private readonly widget = injectWidget<NearQuotaOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ApiUsageStore);
  protected readonly options = readNearQuotaOptions(this.widget.options);
  protected readonly apiKeys = this.store.apiKeys(() => ({
    sort: '-requests',
    filters: { status: 'active' },
    pageSize: 60,
  }));
  protected readonly shown = computed(() => {
    const all = this.apiKeys.hasValue()
      ? (this.apiKeys.value()?.items ?? [])
      : [];
    const fitting = all.filter(({ requests }) => requests > 1000);
    return (fitting.length ? fitting : all).slice(0, this.options.count);
  });
  protected readonly modeOptions = API_KEY_MODE_OPTIONS;
}
