import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DeskSettingsStore } from '@marketplace/helpdesk/desk-settings/data-access';
import {
  FormDropOffOptions,
  readFormDropOffOptions,
} from '../form-drop-off-options';

/** What the groups are called. */
const FORM_DROP_OFF_GROUPS: Readonly<Record<string, string>> = {
  draft: 'Draft',
  open: 'Open',
  closed: 'Closed',
  archived: 'Archived',
};

/** Forms counted by where they stand. */
@Component({
  selector: 'helpdesk-form-drop-off-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (forms.hasValue()) {
      @if (!forms.value().items.length) {
        <ds-empty-state [heading]="'There are no forms' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="State"
          valueLabel="Forms"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (forms.error()) {
      <core-error-message
        message="We couldn’t load the forms"
        (retry)="forms.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((forms.hasValue() && !forms.value().items.length))`,
  },
})
export class FormDropOffWidget {
  private readonly widget = injectWidget<FormDropOffOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DeskSettingsStore);
  private readonly texts = inject(Texts);
  protected readonly options = readFormDropOffOptions(this.widget.options);
  protected readonly forms = this.store.forms(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.forms.hasValue()
      ? (this.forms.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(FORM_DROP_OFF_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
