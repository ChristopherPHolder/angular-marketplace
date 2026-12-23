import {
  Component,
  booleanAttribute,
  inject,
  input,
  output,
} from '@angular/core';
import { LeaveQuestion } from '@marketplace/core/editor/ui';
import { UnsavedWork } from '@marketplace/core/editor/util';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';

/** Saves what somebody works on, always in reach, and warns before it is lost. */
@Component({
  selector: 'venues-save-bar',
  imports: [Alert, Button, LeaveQuestion, TextPipe],
  template: `
    <core-leave-question />
    @if (saving().problem(); as problem) {
      <ds-alert tone="danger">{{ problem | text }}</ds-alert>
    } @else if (changed()) {
      <span>{{ 'Not saved yet' | text }}</span>
    } @else if (done()) {
      <span role="status">{{ done() | text }}</span>
    }
    <button
      dsButton
      type="button"
      [disabled]="!ready()"
      [loading]="saving().isBusy()"
      (click)="saved.emit()"
    >
      {{ label() | text }}
    </button>
  `,
  styleUrl: './save-bar.scss',
})
export class SaveBar {
  readonly saving = input.required<Attempt>();
  readonly changed = input(false, { transform: booleanAttribute });
  /** Whether what is there makes sense. */
  readonly ready = input(false, { transform: booleanAttribute });
  /** What to say once it is saved, in English. */
  readonly done = input('');
  readonly label = input('Save');
  readonly saved = output<void>();

  constructor() {
    inject(UnsavedWork).watch(this.changed);
  }
}
