import { Component, input, output } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';

/** Stays at the bottom of the screen for as long as something isn't saved. */
@Component({
  selector: 'selling-save-bar',
  imports: [Alert, AmountPipe, Button, TextPipe],
  template: `@if (problem(); as problem) {
      <ds-alert tone="danger">{{ problem | text }}</ds-alert>
    }
    <div class="bar">
      <p role="status">
        @if (changes()) {
          {{ changes() | amount: 'changes' }}
        } @else {
          {{ 'Everything is saved' | text }}
        }
      </p>
      <button
        dsButton
        variant="ghost"
        type="button"
        [disabled]="!canUndo()"
        (click)="undone.emit()"
      >
        {{ 'Undo' | text }}
      </button>
      <button
        dsButton
        variant="ghost"
        type="button"
        [disabled]="!canRedo()"
        (click)="redone.emit()"
      >
        {{ 'Redo' | text }}
      </button>
      <button
        dsButton
        type="button"
        [disabled]="!changes()"
        [loading]="busy()"
        (click)="saved.emit()"
      >
        {{ 'Save' | text }}
      </button>
    </div>`,
  styles: `
    :host {
      position: sticky;
      z-index: 1;
      inset-block-end: var(--frame-bottom, 0px);
      display: grid;
      gap: calc(var(--space) * 2);
      padding-block: calc(var(--space) * 3);
      border-block-start: 1px solid var(--color-border);
      background: var(--color-background);
    }
    .bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
    p {
      flex: 1;
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class SaveBar {
  readonly changes = input.required<number>();
  readonly canUndo = input(false);
  readonly canRedo = input(false);
  readonly busy = input(false);
  /** In English: it goes through the `text` pipe. */
  readonly problem = input<string>();

  readonly undone = output<void>();
  readonly redone = output<void>();
  readonly saved = output<void>();
}
