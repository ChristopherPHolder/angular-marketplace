import { Component, input } from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { MessageTemplate } from '@marketplace/entities/message-template/model';
import { MessageTemplateTitlePipe } from '@marketplace/entities/message-template/ui';

/** Tells one of the messages from the others. */
@Component({
  selector: 'content-email-templates-page-item',
  imports: [Icon, MessageTemplateTitlePipe],
  template: `<span class="mark"><ds-icon name="mail" [size]="20" /></span>
    <div>
      <strong>{{ messageTemplate() | messageTemplateTitle }}</strong>
      <small>
        <span>{{ messageTemplate().ownerName }}</span>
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
export class EmailTemplatesPageItem {
  readonly messageTemplate = input.required<MessageTemplate>();
}
