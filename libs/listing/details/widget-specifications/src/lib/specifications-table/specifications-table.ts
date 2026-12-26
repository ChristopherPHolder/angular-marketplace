import { Component, input } from '@angular/core';
import { Field } from '@marketplace/core/catalog/ui';
import { AttributeGroup } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';

/** Everything in one table, two columns wide where there is room. */
@Component({
  selector: 'listing-specifications-table',
  imports: [Field, TextPipe],
  template: `<div class="columns">
    @for (group of groups(); track group.label) {
      <dl>
        @for (fact of group.attributes; track fact.attribute.name) {
          <div [class.wide]="fact.attribute.type === 'table'">
            <dt>{{ fact.attribute.label | text }}</dt>
            <dd>
              <core-field [attribute]="fact.attribute" [value]="fact.value" />
            </dd>
          </div>
        }
      </dl>
    }
  </div>`,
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
    /* A table in half the width is hard to read. */
    .wide {
      grid-template-columns: minmax(0, 1fr);
      gap: calc(var(--space) * 2);
    }
    dt {
      color: var(--color-text-muted);
    }
    dd {
      margin: 0;
    }
    .columns {
      display: block;
      padding: 0;
      border: 0;
    }
    @container (width >= 48rem) {
      .columns {
        columns: 2;
        column-gap: calc(var(--space) * 10);
      }
      dl div {
        break-inside: avoid;
      }
    }
  `,
})
export class SpecificationsTable {
  readonly groups = input.required<readonly AttributeGroup[]>();
}
