import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { HostedCatalogsStore } from '@marketplace/procurement/hosted-catalogs/data-access';
import {
  UploadStateOptions,
  readUploadStateOptions,
} from '../upload-state-options';

/** What the groups are called. */
const UPLOAD_STATE_GROUPS: Readonly<Record<string, string>> = {
  draft: 'Draft',
  published: 'Published',
  archived: 'Archived',
};

/** How many catalogs are drafts, live or archived. */
@Component({
  selector: 'procurement-upload-state-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (catalogs.hasValue()) {
      @if (!catalogs.value().items.length) {
        <ds-empty-state
          [heading]="'No catalog was uploaded' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="State"
          valueLabel="Catalogs"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (catalogs.error()) {
      <core-error-message
        message="We couldn’t load the catalogs"
        (retry)="catalogs.reload()"
      />
    } @else {
      <ds-loading-state like="list" [label]="'Loading' | text" />
    }`,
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
    '[hidden]': `options.whenEmpty === 'hide' && ((catalogs.hasValue() && !catalogs.value().items.length))`,
  },
})
export class UploadStateWidget {
  private readonly widget = injectWidget<UploadStateOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HostedCatalogsStore);
  private readonly texts = inject(Texts);
  protected readonly options = readUploadStateOptions(this.widget.options);
  protected readonly catalogs = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.catalogs.hasValue()
      ? (this.catalogs.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(UPLOAD_STATE_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
