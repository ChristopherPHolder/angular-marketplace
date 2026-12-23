import { Component, computed, input } from '@angular/core';
import { DocumentSignature } from '@marketplace/core/documents/util';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

/** A line for everybody who has to sign, with the names of those who did. */
@Component({
  selector: 'core-document-signatures',
  imports: [DatePipe, TextPipe],
  template: `
    @for (line of lines(); track line.role) {
      <p>
        @if (line.signature; as signature) {
          @if (signature.picture; as picture) {
            <img alt="" [src]="picture" />
          } @else {
            <span class="written">{{ signature.name }}</span>
          }
        }
        <span class="line">
          {{ line.role | text }},
          @if (line.signature; as signature) {
            {{ signature.name }}, {{ signature.place }},
            {{ signature.date | date }}
          } @else {
            {{ 'place and date' | text }}
          }
        </span>
      </p>
    }
  `,
  styles: `
    :host {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(60mm, 1fr));
      align-items: end;
      gap: 6mm 10mm;
      margin-block-start: auto;
      break-inside: avoid;
    }

    p {
      display: grid;
      align-content: end;
      min-block-size: 18mm;
      margin: 0;
    }

    img {
      block-size: 14mm;
      object-fit: contain;
      object-position: start;
    }

    .written {
      font: italic 14pt/1.2 cursive;
    }

    .line {
      padding-block-start: 1mm;
      border-block-start: 0.3mm solid var(--color-text);
      font-size: 0.85em;
    }
  `,
})
export class DocumentSignatures {
  readonly roles = input.required<readonly string[]>();
  readonly signed = input<readonly DocumentSignature[]>([]);

  protected readonly lines = computed(() =>
    this.roles().map((role) => ({
      role,
      signature: this.signed().find((one) => one.role === role),
    })),
  );
}
