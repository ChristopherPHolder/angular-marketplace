import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { ViewingsStore } from '@marketplace/listing/viewings/data-access';
import {
  ViewingReminderOptions,
  readViewingReminderOptions,
} from '../viewing-reminder-options';
import { ViewingReminderSkeleton } from '../viewing-reminder-skeleton/viewing-reminder-skeleton';
import { ViewingReminderView } from '../viewing-reminder-view/viewing-reminder-view';

/** Somebody’s next viewing: when, where and what to bring. */
@Component({
  selector: 'listing-viewing-reminder-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    TextPipe,
    ViewingReminderSkeleton,
    ViewingReminderView,
  ],
  template: `@if (bookings.hasValue()) {
      @if (!bookings.value().items.length) {
        <ds-empty-state
          [heading]="'You have no viewings coming up' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <listing-viewing-reminder-view [one]="bookings.value().items[0]" />
      }
    } @else if (bookings.error()) {
      <core-error-message
        message="We couldn’t load the bookings"
        (retry)="bookings.reload()"
      />
    } @else {
      <listing-viewing-reminder-skeleton />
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
    '[hidden]': `options.whenEmpty === 'hide' && ((bookings.hasValue() && !bookings.value().items.length))`,
  },
})
export class ViewingReminderWidget {
  private readonly widget = injectWidget<ViewingReminderOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ViewingsStore);
  protected readonly options = readViewingReminderOptions(this.widget.options);
  protected readonly bookings = this.store.list(() => ({
    sort: 'startsAt',
    filters: { kind: 'viewing' },
    pageSize: 1,
  }));
}
