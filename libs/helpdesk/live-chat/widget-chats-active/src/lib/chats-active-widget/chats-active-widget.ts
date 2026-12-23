import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { LiveChatStore } from '@marketplace/helpdesk/live-chat/data-access';
import {
  ChatsActiveOptions,
  readChatsActiveOptions,
} from '../chats-active-options';

/** How many chats are archived. */
@Component({
  selector: 'helpdesk-chats-active-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (conversations.hasValue()) {
      @if (!conversations.value().items.length) {
        <ds-empty-state [heading]="'There are no chats' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="closed"
          open="running"
        />
      }
    } @else if (conversations.error()) {
      <core-error-message
        message="We couldn’t load the conversations"
        (retry)="conversations.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((conversations.hasValue() && !conversations.value().items.length))`,
  },
})
export class ChatsActiveWidget {
  private readonly widget = injectWidget<ChatsActiveOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LiveChatStore);
  protected readonly options = readChatsActiveOptions(this.widget.options);
  protected readonly conversations = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.conversations.hasValue()
      ? (this.conversations.value()?.items ?? [])
      : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'archived')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
