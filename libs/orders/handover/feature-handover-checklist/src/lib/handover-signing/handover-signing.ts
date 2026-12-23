import { Component, computed, input, model, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { SignaturePad } from '@marketplace/design-system/signature-pad';
import { Order } from '@marketplace/entities/order/model';
import {
  HandoverRecord,
  missingForHandover,
} from '@marketplace/orders/handover/util';

/** Both sign on the same phone. With the second one, it is theirs. */
@Component({
  selector: 'orders-handover-signing',
  imports: [Alert, Button, SignaturePad, TextPipe],
  template: `<h2>{{ 'Sign, both of you' | text }}</h2>
    <p>
      {{
        'When both signed, the thing is yours and the seller gets the money.'
          | text
      }}
    </p>
    <div class="pads">
      <ds-signature-pad
        [label]="order().sellerName"
        [hint]="'Gives it away' | text"
        [clearLabel]="'Start again' | text"
        [nameLabel]="'Or write the name' | text"
        [value]="record().sellerSigned"
        (valueChange)="change({ sellerSigned: $event })"
      />
      <ds-signature-pad
        [label]="order().buyerName"
        [hint]="'Takes it home' | text"
        [clearLabel]="'Start again' | text"
        [nameLabel]="'Or write the name' | text"
        [value]="record().buyerSigned"
        (valueChange)="change({ buyerSigned: $event })"
      />
    </div>
    @if (problem(); as problem) {
      <ds-alert tone="danger">{{ problem | text }}</ds-alert>
    }
    @if (missing(); as missing) {
      <p id="missing">{{ missing | text }}</p>
    }
    <button
      dsButton
      size="large"
      type="button"
      [attr.aria-describedby]="missing() ? 'missing' : null"
      [disabled]="!!missing()"
      [loading]="busy()"
      (click)="agreed.emit()"
    >
      {{ 'We agree' | text }}
    </button>`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 3);
      container-type: inline-size;
    }
    h2,
    p {
      margin: 0;
    }
    h2 {
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
    p {
      color: var(--color-text-muted);
    }
    .pads {
      display: grid;
      gap: calc(var(--space) * 4);
    }
    button {
      justify-self: start;
    }
    @container (inline-size > 40rem) {
      .pads {
        grid-template-columns: 1fr 1fr;
      }
    }
  `,
})
export class HandoverSigning {
  readonly order = input.required<Order>();
  readonly record = model.required<HandoverRecord>();
  readonly busy = input(false);
  readonly problem = input<string>();
  readonly agreed = output<void>();

  protected readonly missing = computed(() =>
    missingForHandover(this.record()),
  );

  protected change(changes: Partial<HandoverRecord>): void {
    this.record.update((record) => ({ ...record, ...changes }));
  }
}
