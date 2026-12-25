import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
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
  imports: [CareAdviceAccordion, CareAdviceBoxes, WidgetFrame],
  templateUrl: './care-advice-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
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
