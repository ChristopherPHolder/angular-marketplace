import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Textarea } from '@marketplace/design-system/textarea';

/** Puts something in a contract before both have signed it. It says what that costs. */
@Component({
  selector: 'purchase-contract-addition',
  imports: [Button, FormField, Textarea, TextPipe],
  template: `
    @if (isOpen()) {
      <form novalidate (submit)="send($event)">
        <ds-form-field
          [label]="'What should be in it as well?' | text"
          [help]="
            'In one or two sentences, such as “With both keys”. Afterwards both of you sign again.'
              | text
          "
          [error]="
            wasSent() && !text().trim()
              ? ('Write what you agreed on' | text)
              : ''
          "
        >
          <textarea
            dsTextarea
            [maxLength]="2000"
            [invalid]="wasSent() && !text().trim()"
            [(value)]="text"
          ></textarea>
        </ds-form-field>
        <div class="buttons">
          <button type="submit" dsButton [loading]="busy()">
            {{ 'Put it in the contract' | text }}
          </button>
          <button
            type="button"
            dsButton
            variant="ghost"
            (click)="isOpen.set(false)"
          >
            {{ 'Never mind' | text }}
          </button>
        </div>
      </form>
    } @else {
      <button
        type="button"
        dsButton
        wide
        variant="secondary"
        (click)="isOpen.set(true)"
      >
        {{ 'Something is missing' | text }}
      </button>
    }
  `,
  styles: `
    :host,
    form {
      display: grid;
      gap: calc(var(--space) * 3);
    }
    .buttons {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
    }
  `,
})
export class ContractAddition {
  readonly busy = input(false, { transform: booleanAttribute });
  readonly added = output<string>();

  protected readonly isOpen = signal(false);
  protected readonly text = signal('');
  protected readonly wasSent = signal(false);

  protected send(event: Event): void {
    event.preventDefault();
    this.wasSent.set(true);
    const text = this.text().trim();
    if (text) this.added.emit(text);
  }
}
