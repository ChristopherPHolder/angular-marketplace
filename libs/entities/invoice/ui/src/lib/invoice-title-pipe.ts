import { Pipe, PipeTransform } from '@angular/core';
import { Invoice, invoiceTitle } from '@marketplace/entities/invoice/model';

/** What it is called: `{{ invoice | invoiceTitle }}`. Nothing while there is none. */
@Pipe({ name: 'invoiceTitle' })
export class InvoiceTitlePipe implements PipeTransform {
  transform(invoice: Invoice | null | undefined): string {
    return invoice ? invoiceTitle(invoice) : '';
  }
}
