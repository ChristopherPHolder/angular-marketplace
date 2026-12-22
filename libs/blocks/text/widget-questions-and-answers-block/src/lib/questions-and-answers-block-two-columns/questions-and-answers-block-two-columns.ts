import { Component, input } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { QuestionsAndAnswersBlockOptions } from '../questions-and-answers-block-options';

/** Every answer open below its question, for a few short ones. */
@Component({
  selector: 'blocks-questions-and-answers-block-two-columns',
  imports: [BlockHeading, TextPipe],
  template: `<blocks-block-heading [heading]="options().title" />
    <dl>
      @for (one of options().questions; track $index) {
        <div>
          <dt>{{ one.question | text }}</dt>
          <dd>{{ one.answer | text }}</dd>
        </div>
      }
    </dl>`,
  styles: `
    blocks-block-heading {
      margin-block-end: calc(var(--space) * 6);
      color: var(--color-text);
    }
    dl {
      display: grid;
      gap: calc(var(--space) * 8) calc(var(--space) * 12);
      margin: 0;
      color: var(--color-text);
    }
    div {
      padding-block-start: calc(var(--space) * 4);
      border-block-start: 2px solid var(--color-text);
    }
    dt {
      margin-block-end: calc(var(--space) * 2);
      font: 600 1.1875rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    dd {
      margin: 0;
      color: var(--color-text-muted);
      font: 400 1rem / 1.6 var(--font-body);
    }
    @container (width >= 40rem) {
      dl {
        grid-template-columns: 1fr 1fr;
      }
    }
  `,
})
export class QuestionsAndAnswersBlockTwoColumns {
  readonly options = input.required<QuestionsAndAnswersBlockOptions>();
}
