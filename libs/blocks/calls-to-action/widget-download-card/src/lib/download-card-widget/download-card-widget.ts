import { Component } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import {
  DownloadCardOptions,
  readDownloadCardOptions,
} from '../download-card-options';

/** A file to take away, such as a brochure, a price list or a form. */
@Component({
  selector: 'blocks-download-card-widget',
  imports: [BlockHeading, Button, Icon, TextPipe],
  template: `<div class="card">
    <span class="sheet" aria-hidden="true">{{ options.kind }}</span>
    <div class="words">
      <blocks-block-heading [heading]="options.title" [text]="options.text" />
      @if (options.file) {
        <a dsButton download [href]="options.file">
          <ds-icon name="download" />
          {{ options.label | text }}
          <span class="facts">{{ options.kind }} {{ options.size }}</span>
        </a>
      }
    </div>
  </div>`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    .card {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 5) calc(var(--space) * 8);
      padding: clamp(calc(var(--space) * 5), 4cqi, calc(var(--space) * 10));
      border-radius: calc(var(--radius) * 1.5);
      background: var(--color-surface);
      color: var(--color-text);
    }
    .sheet {
      --fold: 1.75rem;
      position: relative;
      display: grid;
      align-items: end;
      inline-size: 7rem;
      aspect-ratio: 3 / 4;
      padding: calc(var(--space) * 3);
      background: linear-gradient(
        225deg,
        transparent calc(var(--fold) * 0.707),
        var(--color-primary) 0
      );
      color: var(--color-on-primary);
      font: 700 1.125rem / 1 var(--font-heading);
      rotate: -4deg;
    }
    .sheet::before {
      position: absolute;
      inset-block-start: 0;
      right: 0;
      inline-size: var(--fold);
      block-size: var(--fold);
      background: linear-gradient(
        45deg,
        color-mix(in srgb, var(--color-primary) 55%, var(--color-text)) 50%,
        transparent 0
      );
      content: '';
    }
    .words {
      display: grid;
      flex: 1 1 14rem;
      justify-items: start;
      gap: calc(var(--space) * 5);
      --heading-size: clamp(1.375rem, 1rem + 1.75cqi, 2rem);
    }
    .facts {
      opacity: 0.8;
      font-weight: 400;
    }
  `,
})
export class DownloadCardWidget {
  private readonly widget = injectWidget<DownloadCardOptions>();
  protected readonly options = readDownloadCardOptions(this.widget.options);
}
