import { Component, DOCUMENT, inject, signal } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Countdown } from '@marketplace/design-system/countdown';
import {
  MaintenanceOptions,
  readMaintenanceOptions,
} from '../maintenance-options';

/** Says that something is closed for a while, why, and when it opens again. */
@Component({
  selector: 'blocks-maintenance-widget',
  imports: [BlockHeading, Button, Countdown, MarketLink, TextPipe],
  templateUrl: './maintenance-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    .closed {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      justify-items: center;
      padding: calc(var(--space) * 16) calc(var(--space) * 3)
        calc(var(--space) * 12);
      background: repeating-linear-gradient(
        -45deg,
        var(--color-surface) 0 calc(var(--space) * 4),
        transparent calc(var(--space) * 4) calc(var(--space) * 8)
      );
      border-radius: var(--radius);
    }
    .sign {
      position: relative;
      display: grid;
      justify-items: center;
      gap: calc(var(--space) * 5);
      inline-size: min(100%, 34rem);
      min-inline-size: 0;
      padding: calc(var(--space) * 8) calc(var(--space) * 5);
      border: 2px solid var(--color-text);
      border-radius: var(--radius);
      background: var(--color-background);
      color: var(--color-text);
      --heading-size: clamp(1.75rem, 1rem + 3cqi, 2.5rem);
    }
    .sign::before {
      content: '';
      position: absolute;
      inset: auto 20% 100%;
      block-size: calc(var(--space) * 10);
      border: 2px solid var(--color-text);
      border-block-end: 0;
      clip-path: none;
      border-start-start-radius: 50% 100%;
      border-start-end-radius: 50% 100%;
    }
    .time {
      display: grid;
      justify-items: center;
      gap: calc(var(--space) * 1);
      margin: 0;
      font: 600 clamp(1.125rem, 5cqi, 1.5rem) / 1.3 var(--font-heading);
    }
    .time > span {
      color: var(--color-text-muted);
      font: 400 0.875rem var(--font-body);
    }
  `,
})
export class MaintenanceWidget {
  private readonly widget = injectWidget<MaintenanceOptions>();
  protected readonly options = readMaintenanceOptions(this.widget.options);
  private readonly window = inject(DOCUMENT).defaultView;
  protected readonly isOver = signal(
    !!this.options.until && Date.parse(this.options.until) <= Date.now(),
  );

  protected reload(): void {
    this.window?.location.reload();
  }
}
