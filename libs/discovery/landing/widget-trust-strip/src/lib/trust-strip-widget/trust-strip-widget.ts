import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { TrustStripAccordion } from '../trust-strip-accordion/trust-strip-accordion';
import { TrustStripBoxes } from '../trust-strip-boxes/trust-strip-boxes';
import { TrustStripCompact } from '../trust-strip-compact/trust-strip-compact';
import { TrustStripFull } from '../trust-strip-full/trust-strip-full';
import {
  TrustStripOptions,
  readTrustStripOptions,
} from '../trust-strip-options';
import { TrustStripSkeleton } from '../trust-strip-skeleton/trust-strip-skeleton';
import { TrustStripTabs } from '../trust-strip-tabs/trust-strip-tabs';

/** Why people can buy here without worrying. */
@Component({
  selector: 'discovery-trust-strip-widget',
  imports: [
    TextPipe,
    TrustStripAccordion,
    TrustStripBoxes,
    TrustStripCompact,
    TrustStripFull,
    TrustStripSkeleton,
    TrustStripTabs,
  ],
  templateUrl: './trust-strip-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
})
export class TrustStripWidget {
  private readonly widget = injectWidget<TrustStripOptions>();
  protected readonly label = this.widget.label;
  protected readonly design = this.widget.design ?? 'full';
  protected readonly options = readTrustStripOptions(this.widget.options);
}
