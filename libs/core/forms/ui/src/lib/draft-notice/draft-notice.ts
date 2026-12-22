import { Component, input, output, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';

/**
 * Says that a form starts with what somebody answered another day, so they
 * don't wonder where it comes from. Draws nothing without a draft.
 */
@Component({
  selector: 'core-draft-notice',
  imports: [Alert, Button, DatePipe, TextPipe],
  template: `@if (savedAt(); as savedAt) {
    @if (!isRead()) {
      <ds-alert [closeLabel]="'Close' | text" (closed)="isRead.set(true)">
        {{
          'We kept your answers from {day}.'
            | text: { day: asDay(savedAt) | date }
        }}
        <button
          type="button"
          dsButton
          slot="actions"
          variant="ghost"
          size="small"
          (click)="startedOver.emit()"
        >
          {{ 'Start over' | text }}
        </button>
      </ds-alert>
    }
  }`,
})
export class DraftNotice {
  /** In milliseconds since 1970, as `FormDrafts` keeps it. */
  readonly savedAt = input<number>();
  /** Throw the draft away and empty the form. */
  readonly startedOver = output<void>();

  protected readonly isRead = signal(false);

  protected asDay(time: number): Date {
    return new Date(time);
  }
}
