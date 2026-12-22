import { Component, computed, inject, input } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ReturnsStore } from '@marketplace/orders/returns/data-access';
import { ReturnWindow, returnWindowOf } from '@marketplace/orders/returns/util';
import { ReturnForm } from '../return-form/return-form';
import { ReturnOrderChoice } from '../return-order-choice/return-order-choice';

/** Why not, for what can’t go back now. */
const REASONS: Readonly<Record<ReturnWindow['state'], string>> = {
  open: '',
  over: 'The 30 days are over. When something broke, look at the warranty.',
  'not-here-yet': 'It isn’t here yet. You can send it back once you have it.',
  never: 'It was called off, went back already, or was never a thing to send.',
};

/** Sends something back, from choosing the order to the label. */
@Component({
  selector: 'orders-start-a-return-page',
  imports: [
    Button,
    EmptyState,
    LoadFailure,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    ReturnForm,
    ReturnOrderChoice,
    Slot,
    TextPipe,
  ],
  templateUrl: './start-a-return-page.html',
})
export class StartAReturnPage {
  private readonly store = inject(ReturnsStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly order = this.store.order(this.orderId);
  protected readonly canReturn = computed(() =>
    this.order.hasValue() ? returnWindowOf(this.order.value()) : undefined,
  );
  protected readonly REASONS = REASONS;

  constructor() {
    describePage(() => ({ title: 'Send something back', isPrivate: true }));
  }
}
