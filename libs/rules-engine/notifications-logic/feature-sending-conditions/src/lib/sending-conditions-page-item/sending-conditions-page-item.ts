import { Component, input } from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { Notification } from '@marketplace/entities/notification/model';
import { NotificationTitlePipe } from '@marketplace/entities/notification/ui';

/** Tells one of the notifications from the others, and what it says. */
@Component({
  selector: 'rules-engine-sending-conditions-page-item',
  imports: [Icon, NotificationTitlePipe],
  template: `<span class="mark"><ds-icon name="bell" [size]="20" /></span>
    <div>
      <strong>{{ notification() | notificationTitle }}</strong>
      <small>
        <span>{{ notification().recipientName }}</span>
      </small>
      <p>{{ notification().text }}</p>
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
    p {
      display: -webkit-box;
      max-inline-size: 60ch;
      margin: var(--space) 0 0;
      overflow: hidden;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
    }
  `,
})
export class SendingConditionsPageItem {
  readonly notification = input.required<Notification>();
}
