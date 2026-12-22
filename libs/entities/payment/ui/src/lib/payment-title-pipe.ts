import { Pipe, PipeTransform } from '@angular/core';
import { Payment, paymentTitle } from '@marketplace/entities/payment/model';

/** What it is called: `{{ payment | paymentTitle }}`. Nothing while there is none. */
@Pipe({ name: 'paymentTitle' })
export class PaymentTitlePipe implements PipeTransform {
  transform(payment: Payment | null | undefined): string {
    return payment ? paymentTitle(payment) : '';
  }
}
