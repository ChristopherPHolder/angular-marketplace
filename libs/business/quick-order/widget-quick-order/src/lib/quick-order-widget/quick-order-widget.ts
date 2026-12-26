import { Component, inject } from '@angular/core';
import { QuickOrderStore } from '@marketplace/business/quick-order/data-access';
import { Actions } from '@marketplace/core/actions/util';
import { FormValues } from '@marketplace/core/forms/util';
import { WidgetForm } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  QuickOrderOptions,
  readQuickOrderOptions,
} from '../quick-order-options';
import { QUICK_ORDER_QUESTIONS } from '../quick-order-questions';

/** For who knows the number: type it, say how many, and it is in the bag. */
@Component({
  selector: 'business-quick-order-widget',
  imports: [WidgetForm],
  template: `
    <core-widget-form
      [options]="options"
      [questions]="questions"
      [send]="send"
      [hasHeading]="!label"
    />
  `,
})
export class QuickOrderWidget {
  private readonly widget = injectWidget<QuickOrderOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(QuickOrderStore);
  private readonly actions = inject(Actions);
  protected readonly options = readQuickOrderOptions(this.widget.options);

  protected readonly send = (answers: FormValues) =>
    this.actions.run({
      name: 'bag.add',
      params: {
        listingId: String(answers['item']),
        quantity: String(answers['quantity']),
      },
    });
  protected readonly questions = QUICK_ORDER_QUESTIONS;
}
