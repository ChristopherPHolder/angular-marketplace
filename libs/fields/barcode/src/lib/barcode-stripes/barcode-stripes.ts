import { Component, computed, input } from '@angular/core';
import { stripesOf } from '../barcode';

/** Draws a barcode that scanners can read, black on white in every theme. */
@Component({
  selector: 'field-barcode-stripes',
  template: `
    @if (stripes(); as stripes) {
      <svg
        [attr.viewBox]="'-9 0 ' + (stripes.length + 18) + ' 50'"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path [attr.d]="path()" />
      </svg>
    }
  `,
  styles: `
    /* A scanner needs real black on real white, whatever the theme. */
    svg {
      display: block;
      inline-size: 200px;
      max-inline-size: 100%;
      block-size: 72px;
      background: white;
      fill: black;
    }
  `,
})
export class BarcodeStripes {
  readonly digits = input.required<string>();

  protected readonly stripes = computed(() => stripesOf(this.digits()));
  protected readonly path = computed(() =>
    Array.from(this.stripes() ?? '', (stripe, index) =>
      stripe === '1' ? `M${index} 0h1v50h-1z` : '',
    ).join(''),
  );
}
