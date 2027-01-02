import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import {
  TypeTask as Task,
  isTyped,
} from '@marketplace/learning/exercises/util';
import { TaskView } from '../task-view';

/** Type a word or a number. */
@Component({
  selector: 'learning-type-task',
  imports: [Button, TextPipe],
  template: `<form (submit)="$event.preventDefault(); check()">
    <input
      #field
      type="text"
      autocomplete="off"
      autocapitalize="off"
      spellcheck="false"
      enterkeyhint="done"
      [attr.aria-label]="'Your answer' | text"
      [readOnly]="isOver()"
      [class.right]="isOver()"
      [value]="typed()"
      (input)="typed.set(field.value)"
    />
    @if (!isOver()) {
      <button dsButton size="large" type="submit" [disabled]="!typed().trim()">
        {{ 'Check' | text }}
      </button>
    }
  </form>`,
  styleUrl: './type-task.scss',
})
export class TypeTask extends TaskView<Task> {
  private readonly field =
    viewChild.required<ElementRef<HTMLInputElement>>('field');
  protected readonly typed = signal('');

  protected check(): void {
    if (this.isOver() || !this.typed().trim()) return;
    const isRight = isTyped(this.task(), this.typed());
    if (!isRight) this.field().nativeElement.select();
    this.tried.emit(isRight);
  }
}
