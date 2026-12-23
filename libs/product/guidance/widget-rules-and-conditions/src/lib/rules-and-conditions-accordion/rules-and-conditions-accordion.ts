import { Component, input } from '@angular/core';
import { Accordion, AccordionItem } from '@marketplace/design-system/accordion';
import { RulesAndConditionsTopic } from '../rules-and-conditions-topic';

/** Only the headings, which open one by one. */
@Component({
  selector: 'product-rules-and-conditions-accordion',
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
export class RulesAndConditionsAccordion {
  readonly topics = input.required<readonly RulesAndConditionsTopic[]>();
}
