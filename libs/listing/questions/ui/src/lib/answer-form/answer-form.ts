import {
  Component,
  ElementRef,
  afterNextRender,
  booleanAttribute,
  input,
  linkedSignal,
  output,
  viewChild,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Textarea } from '@marketplace/design-system/textarea';

/** What a seller says to a question, right below it. */
@Component({
  selector: 'listing-answer-form',
  imports: [Button, FormField, TextPipe, Textarea],
  template: `
    <form (submit)="send($event)">
      <ds-form-field [label]="'Your answer' | text">
        <textarea
          dsTextarea
          rows="2"
          maxlength="1000"
          [(value)]="answer"
        ></textarea>
      </ds-form-field>
      <div class="actions">
        <button
          dsButton
          size="small"
          type="submit"
          [disabled]="!answer().trim()"
          [loading]="busy()"
        >
          {{ 'Send the answer' | text }}
        </button>
        <button
          dsButton
          size="small"
          variant="ghost"
          type="button"
          (click)="cancelled.emit()"
        >
          {{ 'Cancel' | text }}
        </button>
      </div>
    </form>
  `,
  styles: `
    :host {
      display: block;
      inline-size: min(100%, 40rem);
    }
    form {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 3);
    }
    .actions {
      display: flex;
      gap: calc(var(--space) * 2);
    }
    ds-form-field {
      inline-size: 100%;
    }
  `,
})
export class AnswerForm {
  /** What they said before, to change it. */
  readonly before = input('');
  readonly busy = input(false, { transform: booleanAttribute });
  readonly answered = output<string>();
  readonly cancelled = output();

  protected readonly answer = linkedSignal(() => this.before());

  private readonly field = viewChild.required<
    Textarea,
    ElementRef<HTMLTextAreaElement>
  >(Textarea, { read: ElementRef });

  constructor() {
    // Somebody pressed a button to write here.
    afterNextRender(() => this.field().nativeElement.focus());
  }

  protected send(event: Event): void {
    event.preventDefault();
    const answer = this.answer().trim();
    if (answer) this.answered.emit(answer);
  }
}
