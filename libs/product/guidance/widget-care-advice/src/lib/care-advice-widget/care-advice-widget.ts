import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { GuidanceStore } from '@marketplace/product/guidance/data-access';
import { CareAdviceAccordion } from '../care-advice-accordion/care-advice-accordion';
import { CareAdviceBoxes } from '../care-advice-boxes/care-advice-boxes';
import {
  CareAdviceOptions,
  readCareAdviceOptions,
} from '../care-advice-options';
import { CareAdviceTopic } from '../care-advice-topic';

/** How to look after it so it lasts. */
@Component({
  selector: 'product-care-advice-widget',
  imports: [
    CareAdviceAccordion,
    CareAdviceBoxes,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './care-advice-widget.html',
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
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !topics().length))`,
  },
})
export class CareAdviceWidget {
  private readonly widget = injectWidget<CareAdviceOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(GuidanceStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'accordion';
  protected readonly options = readCareAdviceOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly topics = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([title = '', text = '']): CareAdviceTopic => ({ title, text }),
        )
      : [],
  );
}
