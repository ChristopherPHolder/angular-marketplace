import { Component, input } from '@angular/core';
import { DocumentParty } from '@marketplace/core/documents/util';
import { TextPipe } from '@marketplace/core/localization/ui';

/** A name and address. */
@Component({
  selector: 'core-document-party',
  imports: [TextPipe],
  template: `
    @let one = party();
    @if (heading()) {
      <small>{{ heading() | text }}</small>
    }
    <strong>{{ one.name }}</strong>
    @for (line of one.address; track $index) {
      <span>{{ line }}</span>
    }
    @if (one.contact) {
      <span>{{ one.contact }}</span>
    }
    @if (one.taxNumber) {
      <span>{{ 'Tax number' | text }}: {{ one.taxNumber }}</span>
    }
  `,
  styles: `
    :host {
      display: grid;
      align-content: start;
    }

    small {
      color: var(--color-text-muted);
    }
  `,
})
export class DocumentPartyView {
  readonly party = input.required<DocumentParty>();
  /** Such as "Seller". */
  readonly heading = input<string>();
}
