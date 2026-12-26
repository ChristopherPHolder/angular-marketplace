import { Component, inject } from '@angular/core';
import { QuestionnairesStore } from '@marketplace/blocks/questionnaires/data-access';
import { FormValues } from '@marketplace/core/forms/util';
import { WidgetForm } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { SurveyOptions, readSurveyOptions } from '../survey-options';
import { SURVEY_QUESTIONS } from '../survey-questions';

/** A few questions about the market, to make it better. */
@Component({
  selector: 'blocks-survey-widget',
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
export class SurveyWidget {
  private readonly widget = injectWidget<SurveyOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(QuestionnairesStore);
  protected readonly options = readSurveyOptions(this.widget.options);

  protected readonly send = (answers: FormValues) =>
    this.store.send('survey', answers);
  protected readonly questions = SURVEY_QUESTIONS;
}
