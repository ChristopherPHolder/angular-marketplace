import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Scale } from '@marketplace/design-system/scale';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Order } from '@marketplace/entities/order/model';
import { WarrantiesStore } from '@marketplace/orders/warranties/data-access';
import {
  WarrantyStatusOptions,
  readWarrantyStatusOptions,
} from '../warranty-status-options';
import { WarrantyStatusStanding } from '../warranty-status-standing';

const MONTH = 30.44 * 86_400_000;
/** Two years from the day it arrived. Undefined for what never came. */
const monthsCovered = ({ status, placedAt, expectedAt = placedAt }: Order) =>
  status === 'cancelled' || status === 'returned'
    ? undefined
    : Math.max(
        0,
        Math.round(24 - (Date.now() - Date.parse(expectedAt)) / MONTH),
      );

const TONES = ['danger', 'warning', 'success'] as const;

/** How long the seller still answers for what breaks. */
@Component({
  selector: 'orders-warranty-status-widget',
  imports: [
    AmountPipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    Scale,
    TextPipe,
  ],
  templateUrl: './warranty-status-widget.html',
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
export class WarrantyStatusWidget {
  private readonly widget = injectWidget<WarrantyStatusOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(WarrantiesStore);
  protected readonly orderId = this.widget.context['orderId'];
  protected readonly options = readWarrantyStatusOptions(this.widget.options);
  protected readonly order = this.store.one(() => this.orderId);
  protected readonly value = computed(() => {
    const order = this.order.hasValue() ? this.order.value() : undefined;
    return order && monthsCovered(order);
  });
  protected readonly standing = computed(
    (): WarrantyStatusStanding | undefined => {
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
