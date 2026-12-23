import { Component, input } from '@angular/core';
import { Accordion, AccordionItem } from '@marketplace/design-system/accordion';
import { CareAdviceTopic } from '../care-advice-topic';

/** Only the headings, which open one by one. */
@Component({
  selector: 'product-care-advice-accordion',
  imports: [Accordion, AccordionItem],
  template: `<ds-accordion single>
    @for (topic of topics(); track $index) {
      <ds-accordion-item [heading]="topic.title" [open]="$first">
        <p>{{ topic.text }}</p>
      </ds-accordion-item>
    }
  </ds-accordion>`,
  styles: `
    p {
      margin: 0;
      text-wrap: pretty;
    }
  `,
})
export class CareAdviceAccordion {
  readonly topics = input.required<readonly CareAdviceTopic[]>();
}
