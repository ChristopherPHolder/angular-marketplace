import {
  Component,
  ElementRef,
  afterRenderEffect,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { DocumentPrinter } from '@marketplace/core/documents/data-access';
import { Invoice as InvoiceSheet } from '@marketplace/core/documents/ui';
import { Invoice } from '@marketplace/entities/invoice/model';
import { invoicePaper } from '@marketplace/orders/invoices/util';

/** Many invoices, one after the other, that go to the printer once they are there. */
@Component({
  selector: 'orders-invoice-papers',
  imports: [InvoiceSheet],
  template: `@for (paper of papers(); track paper.number) {
    <core-invoice [document]="paper" />
  }`,
  styles: `
    @media screen {
      :host {
        display: none;
      }
    }
    core-invoice {
      display: block;
      break-after: page;
    }
  `,
})
export class InvoicePapers {
  private readonly printer = inject(DocumentPrinter);
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);

  readonly invoices = input.required<readonly Invoice[]>();
  /** What browsers call the file when somebody saves it. */
  readonly name = input.required<string>();
  readonly printed = output<void>();

  protected readonly papers = computed(() => this.invoices().map(invoicePaper));

  constructor() {
    afterRenderEffect(() => {
      this.printer.print(this.host.nativeElement, this.name());
      this.printed.emit();
    });
  }
}
