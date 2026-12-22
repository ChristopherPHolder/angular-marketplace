import { Pipe, PipeTransform } from '@angular/core';
import { Payout, payoutTitle } from '@marketplace/entities/payout/model';

/** What it is called: `{{ payout | payoutTitle }}`. Nothing while there is none. */
@Pipe({ name: 'payoutTitle' })
export class PayoutTitlePipe implements PipeTransform {
  transform(payout: Payout | null | undefined): string {
    return payout ? payoutTitle(payout) : '';
  }
}
