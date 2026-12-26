import { Component, inject } from '@angular/core';
import { FormValues } from '@marketplace/core/forms/util';
import { WidgetForm } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { PreviewsStore } from '@marketplace/product/previews/data-access';
import { TryItOnOptions, readTryItOnOptions } from '../try-it-on-options';
import { TRY_IT_ON_QUESTIONS } from '../try-it-on-questions';

/** Asks to try it before buying. */
@Component({
  selector: 'product-try-it-on-widget',
  imports: [WidgetForm],
  template: `
    <core-widget-form
      [options]="options"
      [questions]="questions"
      [send]="send"
      [hasHeading]="!label"
      [isMissing]="!listingId"
    />
  `,
})
export class TryItOnWidget {
  private readonly widget = injectWidget<TryItOnOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PreviewsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readTryItOnOptions(this.widget.options);

  protected readonly send = (answers: FormValues) =>
    this.store.send('try-it-on', answers, this.listingId);
  protected readonly questions = TRY_IT_ON_QUESTIONS;
}
