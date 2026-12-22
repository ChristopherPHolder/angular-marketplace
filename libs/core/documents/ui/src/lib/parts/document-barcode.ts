import { Component, computed, input } from '@angular/core';
import { barcodeOf } from '@marketplace/core/documents/util';

/** For scanners, with the text under it for people. */
@Component({
  selector: 'core-document-barcode',
  template: `
    @if (barcode(); as drawn) {
      <svg
        aria-hidden="true"
        preserveAspectRatio="none"
        shape-rendering="crispEdges"
        [attr.viewBox]="'0 0 ' + drawn.width + ' 1'"
      >
        @for (bar of drawn.bars; track bar.at) {
          <rect y="0" height="1" [attr.x]="bar.at" [attr.width]="bar.width" />
        }
      </svg>
    }
    <span>{{ code() }}</span>
  `,
  styles: `
    :host {
      display: grid;
      justify-items: center;
      gap: 1mm;
      inline-size: min(100%, 80mm);
      margin-inline: auto;
      background: #fff;
      color: #000;
      font:
        9pt/1.2 ui-monospace,
        monospace;
      letter-spacing: 0.1em;
    }

    svg {
      inline-size: 100%;
      block-size: var(--barcode-height, 14mm);
      fill: #000;
    }
  `,
})
export class DocumentBarcode {
  readonly code = input.required<string>();
  protected readonly barcode = computed(() => barcodeOf(this.code()));
}
