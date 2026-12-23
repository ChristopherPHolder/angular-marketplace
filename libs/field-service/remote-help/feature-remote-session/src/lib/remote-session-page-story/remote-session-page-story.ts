import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Conversation } from '@marketplace/entities/conversation/model';

/** What there is to know about this conversation. */
@Component({
  selector: 'field-service-remote-session-page-story',
  imports: [DatePipe, TextPipe],
  template: `
    <section>
      <h2>{{ 'Messages' | text }}</h2>
      <ol>
        @for (message of conversation().messages; track message.id) {
          <li [class.own]="message.authorId === conversation().startedById">
            <strong>{{ message.authorName }}</strong>
            <p>{{ message.text }}</p>
            <time [attr.datetime]="message.sentAt">{{
              message.sentAt | date
            }}</time>
          </li>
        }
      </ol>
    </section>
  `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    ol {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    ol li {
      justify-self: start;
      max-inline-size: min(100%, 34rem);
      padding: calc(var(--space) * 3) calc(var(--space) * 4);
      border-radius: var(--radius);
      background: var(--color-surface);
    }
    .own {
      justify-self: end;
      background: color-mix(
        in srgb,
        var(--color-primary) 12%,
        var(--color-surface)
      );
    }
    time {
      color: var(--color-text-muted);
      font-size: 0.75rem;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    p {
      max-inline-size: 68ch;
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
  `,
})
export class RemoteSessionPageStory {
  readonly conversation = input.required<Conversation>();
}
