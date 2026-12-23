import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { AnnouncementsDeskStore } from '@marketplace/seller-relations/announcements-desk/data-access';
import {
  FeedbackReceivedOptions,
  readFeedbackReceivedOptions,
} from '../feedback-received-options';

/** What the groups are called. */
const FEEDBACK_RECEIVED_GROUPS: Readonly<Record<string, string>> = {
  email: 'Email',
  push: 'Push message',
  'text-message': 'Text message',
};

/** How announcements reach sellers. */
@Component({
  selector: 'seller-relations-feedback-received-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (messageTemplates.hasValue()) {
      @if (!messageTemplates.value().items.length) {
        <ds-empty-state [heading]="'Nothing was sent yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Channel"
          valueLabel="Sent"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (messageTemplates.error()) {
      <core-error-message
        message="We couldn’t load the messages"
        (retry)="messageTemplates.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((messageTemplates.hasValue() && !messageTemplates.value().items.length))`,
  },
})
export class FeedbackReceivedWidget {
  private readonly widget = injectWidget<FeedbackReceivedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AnnouncementsDeskStore);
  private readonly texts = inject(Texts);
  protected readonly options = readFeedbackReceivedOptions(this.widget.options);
  protected readonly messageTemplates = this.store.list(() => ({
    pageSize: 100,
  }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.messageTemplates.hasValue()
      ? (this.messageTemplates.value()?.items ?? [])
      : []) {
      const key = String(one.channel ?? '');
      totals.set(key, (totals.get(key) ?? 0) + (one.sent ?? 0));
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(FEEDBACK_RECEIVED_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}
