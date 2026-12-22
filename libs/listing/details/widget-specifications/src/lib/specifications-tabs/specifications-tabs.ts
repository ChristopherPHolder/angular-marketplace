import { Component, input } from '@angular/core';
import { Field } from '@marketplace/core/catalog/ui';
import { AttributeGroup } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Tab, Tabs } from '@marketplace/design-system/tabs';
import { SpecificationsOptions } from '../specifications-options';

/** One group at a time. */
@Component({
  selector: 'listing-specifications-tabs',
  imports: [Field, Tab, Tabs, TextPipe],
  template: `<ds-tabs [label]="options().title | text">
    @for (group of groups(); track group.label) {
      <ds-tab
        [value]="group.label ?? 'general'"
        [label]="group.label ?? 'General' | text"
        [badge]="group.attributes.length"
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
      </ds-tab>
    }
  </ds-tabs>`,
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
export class SpecificationsTabs {
  readonly options = input.required<SpecificationsOptions>();
  readonly groups = input.required<readonly AttributeGroup[]>();
}
