import { Component, Signal, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';

/** Whatever can go back, such as a plan somebody works on. */
export interface CanGoBack {
  readonly canUndo: Signal<boolean>;
  readonly canRedo: Signal<boolean>;
  undo(): void;
  redo(): void;
}

/** One step back, and forward again. */
@Component({
  selector: 'venues-undo-buttons',
  imports: [Button, TextPipe],
  template: `
    <button
      dsButton
      type="button"
      variant="ghost"
      size="small"
      [disabled]="!draft().canUndo()"
      (click)="draft().undo()"
    >
      {{ 'Undo' | text }}
    </button>
    <button
      dsButton
      type="button"
      variant="ghost"
      size="small"
      [disabled]="!draft().canRedo()"
      (click)="draft().redo()"
    >
      {{ 'Redo' | text }}
    </button>
  `,
})
export class UndoButtons {
  readonly draft = input.required<CanGoBack>();
}
