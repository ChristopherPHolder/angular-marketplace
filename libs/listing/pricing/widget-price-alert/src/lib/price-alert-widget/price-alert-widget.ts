import { Component, inject, signal } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { FormSuccess } from '@marketplace/core/forms/ui';
import { FormValues } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { PricingStore } from '@marketplace/listing/pricing/data-access';
import { PriceAlertCompact } from '../price-alert-compact/price-alert-compact';
import { PriceAlertFull } from '../price-alert-full/price-alert-full';
import { PriceAlertOneLine } from '../price-alert-one-line/price-alert-one-line';
import {
  PriceAlertOptions,
  readPriceAlertOptions,
} from '../price-alert-options';
import { PriceAlertPanel } from '../price-alert-panel/price-alert-panel';
import { PriceAlertSkeleton } from '../price-alert-skeleton/price-alert-skeleton';
import { PriceAlertSteps } from '../price-alert-steps/price-alert-steps';

/** Tells somebody when it costs what they want to pay. */
@Component({
  selector: 'listing-price-alert-widget',
  imports: [
    Alert,
    EmptyState,
    FormSuccess,
    PriceAlertCompact,
    PriceAlertFull,
    PriceAlertOneLine,
    PriceAlertPanel,
    PriceAlertSkeleton,
    PriceAlertSteps,
    TextPipe,
  ],
  templateUrl: './price-alert-widget.html',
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
  host: { '[hidden]': `options.whenEmpty === 'hide' && (!listingId)` },
})
export class PriceAlertWidget {
  private readonly widget = injectWidget<PriceAlertOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PricingStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'full';
  protected readonly options = readPriceAlertOptions(this.widget.options);
  protected readonly sending = new Attempt();
  protected readonly isSent = signal(false);

  protected async send(answers: FormValues): Promise<void> {
    this.isSent.set(
      await this.sending.run(() =>
        this.store.send('price-alert', answers, this.listingId),
      ),
    );
  }
}
