import { Component, input } from '@angular/core';
import { Field } from '@marketplace/core/catalog/ui';
import { AttributeGroup } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Accordion, AccordionItem } from '@marketplace/design-system/accordion';

/** Groups that open and close, the first one open. */
@Component({
  selector: 'listing-specifications-accordion',
  imports: [Accordion, AccordionItem, Field, TextPipe],
  template: `<ds-accordion>
    @for (group of groups(); track group.label) {
      <ds-accordion-item
        [heading]="group.label ?? 'General' | text"
        [open]="$first"
      >
        <dl>
          @for (fact of group.attributes; track fact.attribute.name) {
            <div>
              <dt>{{ fact.attribute.label | text }}</dt>
              <dd>
                <core-field [attribute]="fact.attribute" [value]="fact.value" />
              </dd>
            </div>
          }
        </dl>
      </ds-accordion-item>
    }
  </ds-accordion>`,
  styles: `
    dl {
      margin: 0;
    }
    div {
      display: grid;
      grid-template-columns: minmax(7rem, 2fr) 3fr;
      gap: calc(var(--space) * 4);
      padding: calc(var(--space) * 2) 0;
      border-block-end: 1px solid var(--color-border);
    }
    dt {
      color: var(--color-text-muted);
    }
    dd {
      margin: 0;
    }
  `,
})
export class SpecificationsAccordion {
  readonly groups = input.required<readonly AttributeGroup[]>();
}
