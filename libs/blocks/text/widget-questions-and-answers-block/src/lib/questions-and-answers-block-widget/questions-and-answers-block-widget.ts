import { Component } from '@angular/core';
import { injectWidget } from '@marketplace/core/widgets/util';
import { QuestionsAndAnswersBlockAccordion } from '../questions-and-answers-block-accordion/questions-and-answers-block-accordion';
import {
  QuestionsAndAnswersBlockOptions,
  readQuestionsAndAnswersBlockOptions,
} from '../questions-and-answers-block-options';
import { QuestionsAndAnswersBlockTwoColumns } from '../questions-and-answers-block-two-columns/questions-and-answers-block-two-columns';

/** What people ask a market again and again, with the answers. */
@Component({
  selector: 'blocks-questions-and-answers-block-widget',
  imports: [
    QuestionsAndAnswersBlockAccordion,
    QuestionsAndAnswersBlockTwoColumns,
  ],
  template: `@switch (design) {
    @case ('two-columns') {
      <blocks-questions-and-answers-block-two-columns [options]="options" />
    }
    @default {
      <blocks-questions-and-answers-block-accordion [options]="options" />
    }
  }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
})
export class QuestionsAndAnswersBlockWidget {
  private readonly widget = injectWidget<QuestionsAndAnswersBlockOptions>();
  protected readonly design = this.widget.design ?? 'accordion';
  protected readonly options = readQuestionsAndAnswersBlockOptions(
    this.widget.options,
  );
}
