import { Component, input, output, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Button } from '@marketplace/design-system/button';
import { Comment } from '@marketplace/entities/comment/model';
import { Confirming } from '@marketplace/interactions/confirming';

/** What one person wrote, and for whoever wrote it a way to take it back. */
@Component({
  selector: 'discovery-guide-comments-entry',
  imports: [Avatar, Button, Confirming, DatePipe, TextPipe],
  template: `<ds-avatar size="medium" [name]="comment().authorName" />
    <article>
      <strong>{{ comment().authorName }}</strong>
      <time [attr.datetime]="comment().writtenAt">{{
        comment().writtenAt | date
      }}</time>
      <p>{{ comment().text }}</p>
      @if (!own()) {
        <!-- Only whoever wrote it can delete it here. -->
      } @else if (isAsking()) {
        <button
          type="button"
          dsButton
          size="small"
          variant="danger"
          (click)="remove()"
        >
          {{ 'Really delete it' | text }}
        </button>
      } @else {
        <button
          type="button"
          dsButton
          size="small"
          variant="ghost"
          interactionConfirming
          (asked)="isAsking.set(true)"
          (confirmed)="remove()"
        >
          {{ 'Delete' | text }}
        </button>
      }
    </article>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: calc(var(--space) * 4);
    }
    time {
      display: block;
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
    p {
      margin: calc(var(--space) * 2) 0;
      overflow-wrap: anywhere;
      white-space: pre-line;
    }
  `,
})
export class GuideCommentsEntry {
  readonly comment = input.required<Comment>();
  /** Whether the person looking at it wrote it. */
  readonly own = input.required<boolean>();
  readonly removed = output();

  protected readonly isAsking = signal(false);

  protected remove(): void {
    this.isAsking.set(false);
    this.removed.emit();
  }
}
