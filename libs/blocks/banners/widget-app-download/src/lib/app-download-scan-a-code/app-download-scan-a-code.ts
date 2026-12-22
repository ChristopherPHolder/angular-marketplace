import { Component, computed, input } from '@angular/core';
import { BannersHeading } from '@marketplace/blocks/banners/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { drawCode } from '../app-download-code';
import { AppDownloadOptions } from '../app-download-options';

/**
 * A code to point a phone at, with a link for people who are on that phone.
 */
@Component({
  selector: 'blocks-app-download-scan-a-code',
  imports: [BannersHeading, Icon, Link, TextPipe],
  template: `<div class="block">
    @if (squares(); as rows) {
      <svg
        role="img"
        [attr.aria-label]="'Code that leads to the app' | text"
        [attr.viewBox]="'-2 -2 ' + (rows.length + 4) + ' ' + (rows.length + 4)"
      >
        <path [attr.d]="path()" />
      </svg>
    }
    <div class="words">
      <blocks-banners-heading
        [heading]="options().title"
        [text]="options().text"
      />
      <p class="how">
        <ds-icon name="camera" />
        {{ 'Point the camera of your phone at the code.' | text }}
      </p>
      <a
        dsLink
        look="standalone"
        [href]="options().code"
        target="_blank"
        rel="noopener"
        >{{ 'Get the app' | text }}</a
      >
    </div>
  </div>`,
  styles: `
    .block {
      display: grid;
      gap: calc(var(--space) * 6);
      align-items: center;
      padding: calc(var(--space) * 6);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
      color: var(--color-text);
      font-family: var(--font-body);
    }
    /* A camera needs dark squares on light, whatever the theme. */
    svg {
      inline-size: min(100%, 13rem);
      padding: calc(var(--space) * 2);
      border: calc(var(--space) * 1) solid var(--color-primary);
      border-radius: calc(var(--radius) * 2);
      background: white;
      fill: black;
      shape-rendering: crispedges;
    }
    .words {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 4);
    }
    .how {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
      margin: 0;
      color: var(--color-text-muted);
    }
    @container (width >= 40rem) {
      .block {
        grid-template-columns: 13rem 1fr;
        gap: calc(var(--space) * 10);
        padding: calc(var(--space) * 8) calc(var(--space) * 10);
      }
    }
  `,
})
export class AppDownloadScanACode {
  readonly options = input.required<AppDownloadOptions>();

  protected readonly squares = computed(() => drawCode(this.options().code));
  /** Every dark square, as one line to draw. */
  protected readonly path = computed(() =>
    (this.squares() ?? [])
      .flatMap((row, y) =>
        row.map((isDark, x) => (isDark ? `M${x} ${y}h1v1h-1z` : '')),
      )
      .join(''),
  );
}
