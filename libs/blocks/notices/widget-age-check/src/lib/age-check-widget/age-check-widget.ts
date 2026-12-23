import { Component, afterNextRender, inject, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { BrowserStorage } from '@marketplace/core/storage/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';
import { AgeCheckOptions, readAgeCheckOptions } from '../age-check-options';

/**
 * Asks how old somebody is before they see what isn’t for everybody. It
 * believes the answer, and remembers it in this browser.
 */
@Component({
  selector: 'blocks-age-check-widget',
  imports: [Button, Dialog, MarketLink, TextPipe],
  templateUrl: './age-check-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    p {
      margin: 0;
      color: var(--color-text);
      font: 400 1rem / 1.5 var(--font-body);
    }
    .age {
      margin-block-end: calc(var(--space) * 3);
      color: var(--color-primary);
      font: 800 5rem / 1 var(--font-heading);
      letter-spacing: -0.04em;
    }
    sup {
      font-size: 0.5em;
    }
  `,
})
export class AgeCheckWidget {
  private readonly widget = injectWidget<AgeCheckOptions>();
  private readonly storage = inject(BrowserStorage);
  protected readonly options = readAgeCheckOptions(this.widget.options);
  protected readonly isAsking = signal(false);
  protected readonly isTooYoung = signal(false);

  constructor() {
    // Only this browser knows the answer from last time.
    afterNextRender(() =>
      this.isAsking.set(
        (this.storage.get<number>('age-check') ?? 0) < this.options.age,
      ),
    );
  }

  protected confirm(): void {
    this.storage.set('age-check', this.options.age);
    this.isAsking.set(false);
  }
}
