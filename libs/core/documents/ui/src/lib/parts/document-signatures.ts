import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

/** A line to sign on for everybody who has to. */
@Component({
  selector: 'core-document-signatures',
  imports: [TextPipe],
  template: `
    @for (role of roles(); track role) {
      <p>{{ role | text }}, {{ 'place and date' | text }}</p>
    }
  `,
  styles: `
    :host {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(60mm, 1fr));
      gap: 18mm 10mm;
      margin-block-start: auto;
      padding-block-start: 18mm;
      break-inside: avoid;
    }

    p {
      margin: 0;
      padding-block-start: 1mm;
      border-block-start: 0.3mm solid var(--color-text);
      font-size: 0.85em;
    }
  `,
})
export class DocumentSignatures {
  readonly roles = input.required<readonly string[]>();
}
