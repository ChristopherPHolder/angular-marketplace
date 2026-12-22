import { Component, input } from '@angular/core';
import { BannersHeading } from '@marketplace/blocks/banners/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { AppDownloadOptions } from '../app-download-options';

/** Words and buttons in front of rings that spread like a signal. */
@Component({
  selector: 'blocks-app-download-store-buttons',
  imports: [BannersHeading, Button, Icon, TextPipe],
  template: `<div class="block">
    <span class="sign" aria-hidden="true"
      ><ds-icon name="download" [size]="34"
    /></span>
    <blocks-banners-heading
      [heading]="options().title"
      [text]="options().text"
      centred
    />
    <div class="stores">
      @if (options().apple; as address) {
        <a dsButton [href]="address" target="_blank" rel="noopener"
          ><ds-icon name="download" /> {{ 'For iPhone and iPad' | text }}</a
        >
      }
      @if (options().android; as address) {
        <a
          dsButton
          variant="secondary"
          [href]="address"
          target="_blank"
          rel="noopener"
          ><ds-icon name="download" /> {{ 'For Android' | text }}</a
        >
      }
    </div>
  </div>`,
  styles: `
    .block {
      position: relative;
      display: grid;
      justify-items: center;
      gap: calc(var(--space) * 5);
      overflow: hidden;
      padding: calc(var(--space) * 12) calc(var(--space) * 5);
      border-radius: calc(var(--radius) * 2);
      background:
        repeating-radial-gradient(
          circle at 50% calc(var(--space) * 18),
          transparent 0 calc(var(--space) * 14),
          color-mix(in srgb, var(--color-primary) 12%, transparent)
            calc(var(--space) * 14) calc(calc(var(--space) * 14) + 1.5px)
        ),
        color-mix(in srgb, var(--color-primary) 7%, var(--color-surface));
      color: var(--color-text);
    }
    .sign {
      display: grid;
      place-items: center;
      inline-size: 4.5rem;
      block-size: 4.5rem;
      border-radius: 1.25rem;
      background: var(--color-primary);
      color: var(--color-on-primary);
      box-shadow: var(--shadow);
    }
    .stores {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 3);
    }
    .stores {
      justify-content: center;
    }
  `,
})
export class AppDownloadStoreButtons {
  readonly options = input.required<AppDownloadOptions>();
}
