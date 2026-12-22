import { Component, inject, signal } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { FormSuccess, SchemaForm } from '@marketplace/core/forms/ui';
import { FormValues } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { VouchersStore } from '@marketplace/purchase/vouchers/data-access';
import {
  VoucherFieldOptions,
  readVoucherFieldOptions,
} from '../voucher-field-options';
import { VOUCHER_FIELD_QUESTIONS } from '../voucher-field-questions';

/** A code that makes something cheaper. */
@Component({
  selector: 'purchase-voucher-field-widget',
  imports: [Alert, FormSuccess, SchemaForm, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    @if (isSent()) {
      <core-form-success
        [heading]="options.thanks | text"
        (again)="isSent.set(false)"
      />
    } @else {
      <div class="view">
        <p>{{ options.text | text }}</p>
        <core-schema-form
          [schema]="questions"
          [submitLabel]="options.submit"
          [busy]="sending.isBusy()"
          (submitted)="send($event)"
        />
      </div>
      @if (sending.problem(); as problem) {
        <ds-alert tone="danger">{{ problem | text }}</ds-alert>
      }
    }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    .view {
      display: grid;
      gap: calc(var(--space) * 5);
    }
    p {
      margin: 0;
      text-wrap: pretty;
    }
    @container (width >= 44rem) {
      .view {
        grid-template-columns: 2fr 3fr;
      }
    }
  `,
})
export class VoucherFieldWidget {
  private readonly widget = injectWidget<VoucherFieldOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(VouchersStore);
  protected readonly options = readVoucherFieldOptions(this.widget.options);
  protected readonly sending = new Attempt();
  protected readonly isSent = signal(false);

  protected async send(answers: FormValues): Promise<void> {
    this.isSent.set(
      await this.sending.run(() => this.store.send('voucher-field', answers)),
    );
  }
  protected readonly questions = VOUCHER_FIELD_QUESTIONS;
}
