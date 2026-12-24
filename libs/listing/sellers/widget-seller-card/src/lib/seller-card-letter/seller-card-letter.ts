import { Component, inject, input, signal } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';
import { Icon } from '@marketplace/design-system/icon';
import {
  SellerLetter,
  SellerLetters,
} from '@marketplace/listing/sellers/data-access';

const QUESTIONS: FormSchema = {
  fields: [
    {
      name: 'name',
      label: 'Your name',
      type: 'text',
      required: true,
      autocomplete: 'name',
    },
    {
      name: 'email',
      label: 'E-mail address',
      type: 'email',
      required: true,
      autocomplete: 'email',
    },
    { name: 'phone', label: 'Phone', type: 'phone', autocomplete: 'tel' },
    { name: 'text', label: 'Your message', type: 'long-text', required: true },
  ],
};

/** A button, and behind it a form that reaches the seller without an account. */
@Component({
  selector: 'listing-seller-card-letter',
  imports: [Alert, Button, Dialog, Icon, SchemaForm, TextPipe],
  template: `<button type="button" dsButton wide (click)="open()">
      <ds-icon name="mail" [size]="18" /> {{ 'Email' | text }}
    </button>
    <ds-dialog
      [(open)]="isOpen"
      [heading]="'Write to the seller' | text"
      [closeLabel]="'Close' | text"
    >
      @if (isSent()) {
        <ds-alert tone="success">{{
          'Your message is on its way' | text
        }}</ds-alert>
      } @else if (isOpen()) {
        @if (work.problem(); as problem) {
          <ds-alert tone="danger">{{ problem | text }}</ds-alert>
        }
        <core-schema-form
          [schema]="questions"
          submitLabel="Send message"
          busyLabel="Sending…"
          [busy]="work.isBusy()"
          (submitted)="send($event)"
        />
      }
    </ds-dialog>`,
})
export class SellerCardLetter {
  private readonly letters = inject(SellerLetters);

  readonly sellerId = input.required<string>();
  readonly listingId = input<string>();

  protected readonly questions = QUESTIONS;
  protected readonly isOpen = signal(false);
  protected readonly isSent = signal(false);
  protected readonly work = new Attempt();

  protected open(): void {
    this.isSent.set(false);
    this.isOpen.set(true);
  }

  protected async send(answers: FormValues): Promise<void> {
    const { name, email, phone, text } = answers as unknown as SellerLetter;
    const letter: SellerLetter = {
      name,
      email,
      text,
      phone: phone || undefined,
      listingId: this.listingId(),
    };
    this.isSent.set(
      await this.work.run(() => this.letters.send(this.sellerId(), letter)),
    );
  }
}
