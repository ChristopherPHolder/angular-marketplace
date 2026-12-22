import { Component, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { TrustStripTopic } from '../trust-strip-options';

/** The first text, and the others when somebody wants to read on. */
@Component({
  selector: 'discovery-trust-strip-compact',
  imports: [Button, TextPipe],
  template: `@for (
      topic of isOpen() ? topics() : topics().slice(0, 1);
      track $index
    ) {
      <p>
        <strong>{{ topic.title | text }}</strong> {{ topic.text | text }}
      </p>
    }
    <button
      type="button"
      dsButton
      variant="ghost"
      size="small"
      [attr.aria-expanded]="isOpen()"
      (click)="isOpen.set(!isOpen())"
    >
      {{ (isOpen() ? 'Read less' : 'Read more') | text }}
    </button>`,
  styles: `
    p {
      margin: 0 0 calc(var(--space) * 2);
    }
    button {
      margin-inline-start: calc(var(--space) * -3);
    }
  `,
})
export class TrustStripCompact {
  readonly topics = input.required<readonly TrustStripTopic[]>();

  protected readonly isOpen = signal(false);
}
