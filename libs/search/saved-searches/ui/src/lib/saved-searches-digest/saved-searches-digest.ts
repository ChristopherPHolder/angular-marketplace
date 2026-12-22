import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Notification } from '@marketplace/entities/notification/model';
import { NotificationTitlePipe } from '@marketplace/entities/notification/ui';

/** How many notifications there are, and which came last. Fits in a corner. */
@Component({
  selector: 'search-saved-searches-digest',
  imports: [NotificationTitlePipe, NumberPipe, TextPipe],
  template: `<p class="total">
      <strong>{{ total() | number }}</strong>
      {{ 'notifications' | text }}
    </p>
    @if (newest().length) {
      <ul>
        @for (notification of newest(); track notification.id) {
          <li>{{ notification | notificationTitle }}</li>
        }
      </ul>
    }`,
  styles: `
    .total {
      margin: 0;
      color: var(--color-text-muted);
    }
    strong {
      display: block;
      color: var(--color-text);
      font-family: var(--font-heading);
      font-size: 2rem;
      line-height: 1.1;
    }
    ul {
      display: grid;
      gap: var(--space);
      margin: calc(var(--space) * 3) 0 0;
      padding: 0;
      list-style: none;
      font-size: 0.875rem;
    }
    li {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  `,
})
export class SavedSearchesDigest {
  readonly total = input.required<number>();
  readonly newest = input<readonly Notification[]>([]);
}
