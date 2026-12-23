import { Component, input } from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { Conversation } from '@marketplace/entities/conversation/model';
import { ConversationTitlePipe } from '@marketplace/entities/conversation/ui';

/** Tells one of the conversations from the others. */
@Component({
  selector: 'quoting-negotiations-page-item',
  imports: [ConversationTitlePipe, Icon],
  template: `<span class="mark"><ds-icon name="message" [size]="20" /></span>
    <div>
      <strong>{{ conversation() | conversationTitle }}</strong>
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
    strong {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
  `,
})
export class NegotiationsPageItem {
  readonly conversation = input.required<Conversation>();
}
