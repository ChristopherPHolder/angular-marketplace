import { Component, inject } from '@angular/core';
import { QuestionnairesStore } from '@marketplace/blocks/questionnaires/data-access';
import { FormValues } from '@marketplace/core/forms/util';
import { WidgetForm } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EnquiryOptions, readEnquiryOptions } from '../enquiry-options';
import { ENQUIRY_QUESTIONS } from '../enquiry-questions';

/** A message to the people who run the market. */
@Component({
  selector: 'blocks-enquiry-widget',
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
export class EnquiryWidget {
  private readonly widget = injectWidget<EnquiryOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(QuestionnairesStore);
  protected readonly options = readEnquiryOptions(this.widget.options);

  protected readonly send = (answers: FormValues) =>
    this.store.send('enquiry', answers);
  protected readonly questions = ENQUIRY_QUESTIONS;
}
