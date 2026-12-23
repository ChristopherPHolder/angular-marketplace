import {
  Component,
  ElementRef,
  computed,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { DocumentPrinter } from '@marketplace/core/documents/data-access';
import { Contract } from '@marketplace/core/documents/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Order } from '@marketplace/entities/order/model';
import { NewOwner, transferPaper } from '@marketplace/orders/handover/util';

/** The paper that says whose it is, to sign and to keep. */
@Component({
  selector: 'orders-transfer-paper',
  imports: [Alert, Button, Contract, Icon, TextPipe],
  template: `<ds-alert tone="success" [heading]="'The paper is ready' | text">{{
      'Print it twice. Both of you sign both, and each keeps one.' | text
    }}</ds-alert>
    <button dsButton type="button" (click)="print()">
      <ds-icon name="receipt" />
      {{ 'Print, or save as PDF' | text }}
    </button>
    <div>
      <core-contract #sheet [document]="paper()" />
    </div>`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 5);
    }
    button {
      justify-self: start;
    }
    div {
      overflow-x: auto;
    }
  `,
})
export class TransferPaper {
  private readonly printer = inject(DocumentPrinter);
  private readonly texts = inject(Texts);
  private readonly sheet = viewChild.required('sheet', { read: ElementRef });

  readonly order = input.required<Order>();
  readonly owner = input.required<NewOwner>();

  protected readonly paper = computed(() =>
    transferPaper(this.order(), this.owner(), (text, params) =>
      this.texts.text(text, params),
    ),
  );

  protected print(): void {
    this.printer.print(
      this.sheet().nativeElement as Element,
      this.paper().title,
    );
  }
}
