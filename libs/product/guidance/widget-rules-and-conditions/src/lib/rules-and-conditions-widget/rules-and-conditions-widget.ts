import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { GuidanceStore } from '@marketplace/product/guidance/data-access';
import { RulesAndConditionsAccordion } from '../rules-and-conditions-accordion/rules-and-conditions-accordion';
import { RulesAndConditionsBoxes } from '../rules-and-conditions-boxes/rules-and-conditions-boxes';
import {
  RulesAndConditionsOptions,
  readRulesAndConditionsOptions,
} from '../rules-and-conditions-options';
import { RulesAndConditionsTopic } from '../rules-and-conditions-topic';

/** What applies when somebody takes it. */
@Component({
  selector: 'product-rules-and-conditions-widget',
  imports: [RulesAndConditionsAccordion, RulesAndConditionsBoxes, WidgetFrame],
  templateUrl: './rules-and-conditions-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class RulesAndConditionsWidget {
  private readonly widget = injectWidget<RulesAndConditionsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(GuidanceStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'accordion';
  protected readonly options = readRulesAndConditionsOptions(
    this.widget.options,
  );
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly topics = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([title = '', text = '']): RulesAndConditionsTopic => ({
            title,
            text,
          }),
        )
      : [],
  );
}
