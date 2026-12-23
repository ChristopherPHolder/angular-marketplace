import { Component, computed, input } from '@angular/core';
import { drawCode } from './draw-code';

/**
 * A QR code to point a phone at. Draws nothing when the text is too long, so
 * always say or link the same thing next to it.
 */
@Component({
  selector: 'ds-scan-code',
  template: `@if (squares(); as rows) {
    <svg
      role="img"
      [attr.aria-label]="label()"
      [attr.viewBox]="'-2 -2 ' + (rows.length + 4) + ' ' + (rows.length + 4)"
    >
      <path [attr.d]="path()" />
    </svg>
  }`,
  styleUrl: './scan-code.scss',
})
export class ScanCode {
  /** What a phone reads, such as an address. About 130 letters fit. */
  readonly text = input.required<string>();
  /** Where it leads, for people who can't see it. */
  readonly label = input.required<string>();

  protected readonly squares = computed(() => drawCode(this.text()));
  /** Every dark square, as one line to draw. */
  protected readonly path = computed(() =>
    (this.squares() ?? [])
      .flatMap((row, y) =>
        row.map((isDark, x) => (isDark ? `M${x} ${y}h1v1h-1z` : '')),
      )
      .join(''),
  );
}
