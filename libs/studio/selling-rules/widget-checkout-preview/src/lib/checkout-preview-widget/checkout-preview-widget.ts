import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { FormFlow } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { checkoutFor } from '@marketplace/core/selling/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { SellingRulesStore } from '@marketplace/studio/selling-rules/data-access';

/** The checkout as buyers will see it, to go through. */
@Component({
  selector: 'studio-checkout-preview-widget',
  imports: [
    EmptyState,
    FormFlowView,
    FormSuccess,
    SegmentedControl,
    SegmentedOption,
    TextPipe,
  ],
  templateUrl: './checkout-preview-widget.html',
  styleUrl: './checkout-preview-widget.scss',
})
export class CheckoutPreviewWidget {
  protected readonly store = inject(SellingRulesStore);
  protected readonly buyer = signal('member');
  protected readonly isGuest = computed(() => this.buyer() === 'guest');
  /** It starts again when a step changes. */
  protected readonly flow = computed(
    () =>
      new FormFlow(
        checkoutFor(this.store.checkout(), { isGuest: this.isGuest() }),
      ),
  );
  protected readonly isDone = linkedSignal({
    source: this.flow,
    computation: () => false,
  });

  protected startAgain(): void {
    this.flow().startAgain();
    this.isDone.set(false);
  }
}
