import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RemoteHelpStore } from '@marketplace/field-service/remote-help/data-access';
import {
  SessionLengthOptions,
  readSessionLengthOptions,
} from '../session-length-options';

/** What the groups are called. */
const SESSION_LENGTH_GROUPS: Readonly<Record<string, string>> = {
  private: 'Private',
  support: 'Support',
  forum: 'Forum',
  assistant: 'Assistant',
};

/** Help sessions counted by kind. */
@Component({
  selector: 'field-service-session-length-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (conversations.hasValue()) {
      @if (!conversations.value().items.length) {
        <ds-empty-state
          [heading]="'There were no sessions' | text"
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
          partLabel="Kind"
          valueLabel="Sessions"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (conversations.error()) {
      <core-error-message
        message="We couldn’t load the conversations"
        (retry)="conversations.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((conversations.hasValue() && !conversations.value().items.length))`,
  },
})
export class SessionLengthWidget {
  private readonly widget = injectWidget<SessionLengthOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RemoteHelpStore);
  private readonly texts = inject(Texts);
  protected readonly options = readSessionLengthOptions(this.widget.options);
  protected readonly conversations = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.conversations.hasValue()
      ? (this.conversations.value()?.items ?? [])
      : []) {
      const key = String(one.kind ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(SESSION_LENGTH_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
