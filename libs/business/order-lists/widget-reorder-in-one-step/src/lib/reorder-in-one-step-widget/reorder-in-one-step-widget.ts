import { Component, computed, inject, linkedSignal } from '@angular/core';
import { OrderListsStore } from '@marketplace/business/order-lists/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ReorderInOneStepChoice } from '../reorder-in-one-step-choice';
import {
  ReorderInOneStepOptions,
  readReorderInOneStepOptions,
} from '../reorder-in-one-step-options';

/** Lists of what the company orders again and again. */
@Component({
  selector: 'business-reorder-in-one-step-widget',
  imports: [
    Button,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MarketLink,
    Radio,
    RadioOption,
    TextPipe,
  ],
  templateUrl: './reorder-in-one-step-widget.html',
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
    .next {
      margin: calc(var(--space) * 4) 0 0;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((collections.hasValue() && !collections.value().items.length))`,
  },
})
export class ReorderInOneStepWidget {
  private readonly widget = injectWidget<ReorderInOneStepOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(OrderListsStore);
  protected readonly options = readReorderInOneStepOptions(this.widget.options);
  protected readonly collections = this.store.list(() => ({ pageSize: 20 }));
  protected readonly choices = computed((): readonly ReorderInOneStepChoice[] =>
    (this.collections.hasValue()
      ? (this.collections.value()?.items ?? [])
      : []
    ).map((one) => ({
      id: one.id,
      name: one.name,
      text: one.description ?? '',
    })),
  );
  protected readonly chosen = linkedSignal(() => this.choices()[0]?.id ?? '');

  protected pick(id: string): void {
    this.chosen.set(id);
  }
}
