import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { SecondStepSetup } from '@marketplace/core/authentication/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { CodeInput } from '@marketplace/design-system/code-input';
import { FormField } from '@marketplace/design-system/form-field';
import { Link } from '@marketplace/design-system/link';
import { ScanCode } from '@marketplace/design-system/scan-code';

/**
 * Gives somebody's authenticator app its key, in whichever way they can take
 * it: with a camera, by a link on the same phone, or typed in. A code from the
 * app proves that it worked.
 */
@Component({
  selector: 'account-two-step-setup',
  imports: [Button, CodeInput, FormField, Link, ScanCode, TextPipe],
  templateUrl: './two-step-setup.html',
  styleUrl: './two-step-setup.scss',
})
export class TwoStepSetup {
  readonly setup = input.required<SecondStepSetup>();
  readonly busy = input(false, { transform: booleanAttribute });

  /** A code from the app. */
  readonly entered = output<string>();
  readonly cancelled = output<void>();

  protected readonly code = signal('');
  /** In groups of four, which are easier to type. */
  protected readonly key = computed(() =>
    (this.setup().key.match(/.{1,4}/g) ?? []).join(' '),
  );

  protected send(): void {
    if (this.code().length === 6 && !this.busy()) {
      this.entered.emit(this.code());
    }
  }
}
