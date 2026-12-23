import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TrackingStore } from '@marketplace/shipping-desk/tracking/data-access';
import {
  MessageOpensOptions,
  readMessageOpensOptions,
} from '../message-opens-options';

/** How many tracking messages were opened. */
@Component({
  selector: 'shipping-desk-message-opens-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (notifications.hasValue()) {
      @if (!notifications.value().items.length) {
        <ds-empty-state [heading]="'No messages sent' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="read"
          open="unread"
        />
      }
    } @else if (notifications.error()) {
      <core-error-message
        message="We couldn’t load the notifications"
        (retry)="notifications.reload()"
      />
    } @else {
      <ds-loading-state like="bar" [label]="'Loading' | text" />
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
    '[hidden]': `options.whenEmpty === 'hide' && ((notifications.hasValue() && !notifications.value().items.length))`,
  },
})
export class MessageOpensWidget {
  private readonly widget = injectWidget<MessageOpensOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TrackingStore);
  protected readonly options = readMessageOpensOptions(this.widget.options);
  protected readonly notifications = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.notifications.hasValue()
      ? (this.notifications.value()?.items ?? [])
      : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'read')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
