import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Accordion, AccordionItem } from '@marketplace/design-system/accordion';
import { ShopHeaderTopic } from '../shop-header-options';

/** Only the headings, which open one by one. */
@Component({
  selector: 'blocks-shop-header-logo-only',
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
export class ShopHeaderLogoOnly {
  readonly topics = input.required<readonly ShopHeaderTopic[]>();
}
