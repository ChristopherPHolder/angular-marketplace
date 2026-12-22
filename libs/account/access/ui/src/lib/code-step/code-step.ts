import {
  Component,
  booleanAttribute,
  computed,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { CodeInput } from '@marketplace/design-system/code-input';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';

/**
 * Asks for six digits, from an e-mail or from an app. Whoever lost the phone
 * with the app takes one of their recovery codes instead.
 */
@Component({
  selector: 'account-code-step',
  imports: [Alert, Button, CodeInput, FormField, Input, TextPipe],
  templateUrl: './code-step.html',
  styleUrl: './code-step.scss',
})
export class CodeStep {
  readonly from = input.required<'mail' | 'app'>();
  /** Where the code went. */
  readonly email = input('');
  /** Only a demo knows it, because it sends no e-mail. */
  readonly demoCode = input<string>();
  readonly busy = input(false, { transform: booleanAttribute });

  readonly entered = output<string>();
  /** Send another one. */
  readonly again = output<void>();

  /** The next question starts empty. */
  protected readonly code = linkedSignal({
    source: this.from,
    computation: () => '',
  });
  protected readonly isRecovering = signal(false);
  protected readonly isComplete = computed(
    () => this.code().trim().length >= (this.isRecovering() ? 10 : 6),
  );

  protected send(): void {
    if (this.isComplete() && !this.busy()) this.entered.emit(this.code());
  }

  protected recover(isRecovering: boolean): void {
    this.code.set('');
    this.isRecovering.set(isRecovering);
  }
}
