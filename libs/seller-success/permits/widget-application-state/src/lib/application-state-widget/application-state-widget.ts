import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PermitsStore } from '@marketplace/seller-success/permits/data-access';
import {
  ApplicationStateOptions,
  readApplicationStateOptions,
} from '../application-state-options';

/** What the groups are called. */
const APPLICATION_STATE_GROUPS: Readonly<Record<string, string>> = {
  pending: 'To check',
  valid: 'Valid',
  expired: 'Expired',
  revoked: 'Withdrawn',
  rejected: 'Refused',
};

/** Where your applications stand. */
@Component({
  selector: 'seller-success-application-state-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (certificates.hasValue()) {
      @if (!certificates.value().items.length) {
        <ds-empty-state
          [heading]="'You applied for nothing' | text"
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
          valueLabel="Applications"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (certificates.error()) {
      <core-error-message
        message="We couldn’t load the certificates"
        (retry)="certificates.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((certificates.hasValue() && !certificates.value().items.length))`,
  },
})
export class ApplicationStateWidget {
  private readonly widget = injectWidget<ApplicationStateOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PermitsStore);
  private readonly texts = inject(Texts);
  protected readonly options = readApplicationStateOptions(this.widget.options);
  protected readonly certificates = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.certificates.hasValue()
      ? (this.certificates.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(APPLICATION_STATE_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
