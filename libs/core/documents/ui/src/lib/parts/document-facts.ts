import { Component, input } from '@angular/core';
import { DocumentFact } from '@marketplace/core/documents/util';
import { TextPipe } from '@marketplace/core/localization/ui';

/** Names and values, as many next to each other as fit. */
@Component({
  selector: 'core-document-facts',
  imports: [TextPipe],
  template: `
    <dl>
      @for (fact of facts(); track fact.label) {
        <div>
          <dt>{{ fact.label | text }}</dt>
          <dd>{{ fact.value }}</dd>
        </div>
      }
    </dl>
  `,
  styles: `
    dl {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(28mm, 1fr));
      gap: 3mm 6mm;
      margin: 0;
    }

    dt {
      color: var(--color-text-muted);
      font-size: 0.85em;
    }

    dd {
      margin: 0;
      font-weight: 600;
    }
  `,
})
export class DocumentFacts {
  readonly facts = input.required<readonly DocumentFact[]>();
}
