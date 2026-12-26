import { Component, computed, inject } from '@angular/core';
import { textIn } from '@marketplace/core/catalog/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { ConditionStore } from '@marketplace/listing/condition/data-access';
import { ConditionSummaryDial } from '../condition-summary-dial/condition-summary-dial';
import {
  ConditionSummaryOptions,
  readConditionSummaryOptions,
} from '../condition-summary-options';
import { ConditionSummaryStanding } from '../condition-summary-standing';
import { ConditionSummarySteps } from '../condition-summary-steps/condition-summary-steps';

const TONES = ['danger', 'warning', 'success'] as const;

/** How used it is, in the words of the market. */
@Component({
  selector: 'listing-condition-summary-widget',
  imports: [ConditionSummaryDial, ConditionSummarySteps, WidgetFrame],
  templateUrl: './condition-summary-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class ConditionSummaryWidget {
  private readonly widget = injectWidget<ConditionSummaryOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ConditionStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'steps';
  protected readonly options = readConditionSummaryOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly value = computed(() =>
    this.listing.hasValue()
      ? textIn(this.listing.value()?.attributes[this.options.attribute])
      : undefined,
  );
  protected readonly standing = computed(
    (): ConditionSummaryStanding | undefined => {
      const { levels } = this.options;
      const value = this.value();
      if (value === undefined) return undefined;
      const level = levels.findIndex(({ name }) => name === value);
      if (level < 0) return undefined;
      const { name, text } = levels[level];
      return {
        level,
        name,
        text,
        tone: TONES[Math.floor((level / levels.length) * TONES.length)],
      };
    },
  );
}
