import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Conversation } from '@marketplace/entities/conversation/model';
import { ConversationTitlePipe } from '@marketplace/entities/conversation/ui';

/** Tells one of the conversations from the others. */
@Component({
  selector: 'helpdesk-chat-sessions-page-item',
  imports: [ConversationTitlePipe, Icon, MarketLink],
  template: `<span class="mark"><ds-icon name="message" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'helpdesk/live-chat/chat-transcript/' + conversation().id
        "
        >{{ conversation() | conversationTitle }}</a
      >
      <small>
        <span>{{ conversation().startedByName }}</span>
        <span>{{ conversation().withName }}</span>
      </small>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    small a {
      color: inherit;
    }
  `,
})
export class ChatSessionsPageItem {
  readonly conversation = input.required<Conversation>();
}
