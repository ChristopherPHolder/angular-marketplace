import { Component, input } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Accordion, AccordionItem } from '@marketplace/design-system/accordion';
import { QuestionsAndAnswersBlockOptions } from '../questions-and-answers-block-options';

/** Questions below each other. An answer opens with a press. */
@Component({
  selector: 'blocks-questions-and-answers-block-accordion',
  imports: [Accordion, AccordionItem, BlockHeading, TextPipe],
  template: `<section class="page">
    <blocks-block-heading [heading]="options().title" />
    <ds-accordion>
      @for (one of options().questions; track $index) {
        <ds-accordion-item [heading]="one.question | text"
          ><p>{{ one.answer | text }}</p></ds-accordion-item
        >
      }
    </ds-accordion>
  </section>`,
  styles: `
    .page {
      display: grid;
      gap: calc(var(--space) * 4) calc(var(--space) * 10);
      color: var(--color-text);
    }
    p {
      max-inline-size: 65ch;
      margin: 0;
      font: 400 1rem / 1.6 var(--font-body);
    }
    @container (width >= 56rem) {
      .page:has(h2) {
        grid-template-columns: 1fr 2fr;
      }
    }
  `,
})
export class QuestionsAndAnswersBlockAccordion {
  readonly options = input.required<QuestionsAndAnswersBlockOptions>();
}
