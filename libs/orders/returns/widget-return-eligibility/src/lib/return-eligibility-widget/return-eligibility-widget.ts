import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Scale } from '@marketplace/design-system/scale';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Order } from '@marketplace/entities/order/model';
import { ReturnsStore } from '@marketplace/orders/returns/data-access';
import {
  ReturnEligibilityOptions,
  readReturnEligibilityOptions,
} from '../return-eligibility-options';
import { ReturnEligibilityStanding } from '../return-eligibility-standing';

const DAYS_TO_RETURN = 30;
/** Counted from the day it arrived. Undefined for what never came. */
const daysToReturn = ({ status, placedAt, expectedAt = placedAt }: Order) => {
  if (status === 'cancelled' || status === 'returned') return undefined;
  const last = Date.parse(expectedAt) + DAYS_TO_RETURN * 86_400_000;
  return Math.min(
    DAYS_TO_RETURN,
    Math.max(0, Math.ceil((last - Date.now()) / 86_400_000)),
  );
};

const TONES = ['danger', 'warning', 'success'] as const;

/** Whether somebody can still send an order back, and for how long. */
@Component({
  selector: 'orders-return-eligibility-widget',
  imports: [
    AmountPipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    Scale,
    TextPipe,
  ],
  templateUrl: './return-eligibility-widget.html',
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
    .value {
      margin: 0 0 calc(var(--space) * 2);
      font: 600 1.75rem / 1.2 var(--font-heading);
    }
    .text {
      max-inline-size: 60ch;
      margin: calc(var(--space) * 3) 0 0;
      color: var(--color-text-muted);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!orderId || (order.hasValue() && !standing()))`,
  },
})
export class ReturnEligibilityWidget {
  private readonly widget = injectWidget<ReturnEligibilityOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ReturnsStore);
  protected readonly orderId = this.widget.context['orderId'];
  protected readonly options = readReturnEligibilityOptions(
    this.widget.options,
  );
  protected readonly order = this.store.order(() => this.orderId);
  protected readonly value = computed(() => {
    const order = this.order.hasValue() ? this.order.value() : undefined;
    return order && daysToReturn(order);
  });
  protected readonly standing = computed(
    (): ReturnEligibilityStanding | undefined => {
      const { levels } = this.options;
      const value = this.value();
      if (value === undefined) return undefined;
      const level = Math.max(
        0,
        levels.findLastIndex(({ from }) => value >= from),
      );
      const { name, text } = levels[level];
      return {
        level,
        name,
        text,
        value,
        tone: TONES[Math.floor((level / levels.length) * TONES.length)],
      };
    },
  );
  private readonly texts = inject(Texts);
  protected readonly names = computed(() =>
    this.options.levels.map(({ name }) => this.texts.text(name)),
  );
}
