import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Accordion, AccordionItem } from '@marketplace/design-system/accordion';
import { TrustStripTopic } from '../trust-strip-options';

/** Only the headings, which open one by one. */
@Component({
  selector: 'discovery-trust-strip-accordion',
  imports: [Accordion, AccordionItem, TextPipe],
  template: `<ds-accordion single>
    @for (topic of topics(); track $index) {
      <ds-accordion-item [heading]="topic.title | text" [open]="$first">
        <p>{{ topic.text | text }}</p>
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
export class TrustStripAccordion {
  readonly topics = input.required<readonly TrustStripTopic[]>();
}
