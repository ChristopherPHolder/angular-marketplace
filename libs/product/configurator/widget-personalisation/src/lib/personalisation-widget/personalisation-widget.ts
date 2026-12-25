import { Component, inject } from '@angular/core';
import { FormValues } from '@marketplace/core/forms/util';
import { WidgetForm } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { ConfiguratorStore } from '@marketplace/product/configurator/data-access';
import {
  PersonalisationOptions,
  readPersonalisationOptions,
} from '../personalisation-options';
import { PERSONALISATION_QUESTIONS } from '../personalisation-questions';

/** A name or a few words to have put on it. */
@Component({
  selector: 'product-personalisation-widget',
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
export class PersonalisationWidget {
  private readonly widget = injectWidget<PersonalisationOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ConfiguratorStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readPersonalisationOptions(this.widget.options);

  protected readonly send = (answers: FormValues) =>
    this.store.send('personalisation', answers, this.listingId);
  protected readonly questions = PERSONALISATION_QUESTIONS;
}
