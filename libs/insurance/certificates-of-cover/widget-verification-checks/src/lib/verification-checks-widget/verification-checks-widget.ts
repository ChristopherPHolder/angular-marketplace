import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CertificatesOfCoverStore } from '@marketplace/insurance/certificates-of-cover/data-access';
import {
  VerificationChecksOptions,
  readVerificationChecksOptions,
} from '../verification-checks-options';

/** What the groups are called. */
const VERIFICATION_CHECKS_GROUPS: Readonly<Record<string, string>> = {
  pending: 'To check',
  valid: 'Valid',
  expired: 'Expired',
  revoked: 'Withdrawn',
  rejected: 'Refused',
};

/** Where certificates stand. */
@Component({
  selector: 'insurance-verification-checks-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (certificates.hasValue()) {
      @if (!certificates.value().items.length) {
        <ds-empty-state [heading]="'No certificates yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="State"
          valueLabel="Certificates"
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
export class VerificationChecksWidget {
  private readonly widget = injectWidget<VerificationChecksOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CertificatesOfCoverStore);
  private readonly texts = inject(Texts);
  protected readonly options = readVerificationChecksOptions(
    this.widget.options,
  );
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
        label: this.texts.text(VERIFICATION_CHECKS_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
