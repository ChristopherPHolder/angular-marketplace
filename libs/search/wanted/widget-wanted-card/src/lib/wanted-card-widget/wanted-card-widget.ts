import { Component, inject } from '@angular/core';
import { FormValues } from '@marketplace/core/forms/util';
import { WidgetForm } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { WantedStore } from '@marketplace/search/wanted/data-access';
import {
  WantedCardOptions,
  readWantedCardOptions,
} from '../wanted-card-options';
import { WANTED_CARD_QUESTIONS } from '../wanted-card-questions';

/** Says what somebody is looking for, so sellers can come to them. */
@Component({
  selector: 'search-wanted-card-widget',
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
export class WantedCardWidget {
  private readonly widget = injectWidget<WantedCardOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(WantedStore);
  protected readonly options = readWantedCardOptions(this.widget.options);

  protected readonly send = (answers: FormValues) =>
    this.store.send('wanted-card', answers);
  protected readonly questions = WANTED_CARD_QUESTIONS;
}
