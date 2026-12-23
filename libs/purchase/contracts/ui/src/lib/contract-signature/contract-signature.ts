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
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { SignaturePad } from '@marketplace/design-system/signature-pad';
import { Signature } from '@marketplace/purchase/contracts/util';

/** Who signs, where, and their hand if they like. The name alone counts as well. */
@Component({
  selector: 'purchase-contract-signature',
  imports: [Button, FormField, Input, SignaturePad, TextPipe],
  template: `
    <form novalidate (submit)="send($event)">
      <ds-form-field
        [label]="'Your full name' | text"
        [error]="nameProblem() | text"
      >
        <input
          dsInput
          autocomplete="name"
          [required]="true"
          [invalid]="!!nameProblem()"
          [(value)]="name"
        />
      </ds-form-field>
      <ds-form-field
        [label]="'Place' | text"
        [help]="'Where you are right now' | text"
        [error]="placeProblem() | text"
      >
        <input
          dsInput
          autocomplete="address-level2"
          [required]="true"
          [invalid]="!!placeProblem()"
          [(value)]="place"
        />
      </ds-form-field>
      <ds-signature-pad
        [label]="'Your signature' | text"
        [hint]="'Sign here, if you like' | text"
        [clearLabel]="'Clear' | text"
        [nameLabel]="'Or let us write a name for you' | text"
        [(value)]="picture"
      />
      <button type="submit" dsButton [loading]="busy()">
        {{ 'Sign the contract' | text }}
      </button>
    </form>
  `,
  styles: `
    form {
      display: grid;
      gap: calc(var(--space) * 5);
      max-inline-size: 36rem;
    }
    button {
      justify-self: start;
    }
  `,
})
export class ContractSignature {
  /** What we know already. People can change it: they sign, not their account. */
  readonly suggested = input('');
  readonly busy = input(false, { transform: booleanAttribute });
  readonly signed = output<Pick<Signature, 'name' | 'place' | 'picture'>>();

  protected readonly name = linkedSignal(this.suggested);
  protected readonly place = signal('');
  protected readonly picture = signal('');
  private readonly wasSent = signal(false);
  protected readonly nameProblem = computed(() =>
    this.wasSent() && !this.name().trim() ? 'Say who signs' : '',
  );
  protected readonly placeProblem = computed(() =>
    this.wasSent() && !this.place().trim() ? 'Say where you are' : '',
  );

  protected send(event: Event): void {
    event.preventDefault();
    this.wasSent.set(true);
    if (this.nameProblem() || this.placeProblem()) return;
    const picture = this.picture();
    this.signed.emit({
      name: this.name().trim(),
      place: this.place().trim(),
      ...(picture && { picture }),
    });
  }
}
