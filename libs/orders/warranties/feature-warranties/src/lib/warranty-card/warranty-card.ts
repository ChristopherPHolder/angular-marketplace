import { Component, computed, inject, input } from '@angular/core';
import {
  AmountPipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Modules } from '@marketplace/core/modules/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Progress } from '@marketplace/design-system/progress';
import { Warranty } from '@marketplace/orders/warranties/util';

/** One thing, how long its seller still answers for it, and what to do when it breaks. */
@Component({
  selector: 'orders-warranty-card',
  imports: [
    AmountPipe,
    Button,
    DatePipe,
    MarketLink,
    MediaImage,
    Progress,
    TextPipe,
  ],
  templateUrl: './warranty-card.html',
  styleUrl: './warranty-card.scss',
})
export class WarrantyCard {
  private readonly modules = inject(Modules);

  readonly warranty = input.required<Warranty>();

  protected readonly tone = computed(() =>
    this.warranty().state === 'soon' ? 'warning' : 'success',
  );
  protected readonly canReport = computed(
    () =>
      this.warranty().state !== 'over' && this.modules.isOn('orders/claims'),
  );
}
