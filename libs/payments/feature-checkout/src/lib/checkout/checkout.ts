import { Component, computed, inject } from '@angular/core';
import { BagStore } from '@marketplace/payments/data-access';
import { PageHeader } from '@marketplace/shared/ui';
import { formatMoney } from '@marketplace/shared/util';

@Component({
  selector: 'payments-checkout',
  imports: [PageHeader],
  templateUrl: './checkout.html',
})
export class Checkout {
  protected readonly bag = inject(BagStore);
  protected readonly total = computed(() => formatMoney(this.bag.total()));
}
