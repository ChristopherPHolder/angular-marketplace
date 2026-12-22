import { Component, computed, inject } from '@angular/core';
import { textIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { ConditionStore } from '@marketplace/listing/condition/data-access';
import { ConditionSummaryBadge } from '../condition-summary-badge/condition-summary-badge';
import { ConditionSummaryCompact } from '../condition-summary-compact/condition-summary-compact';
import { ConditionSummaryDial } from '../condition-summary-dial/condition-summary-dial';
import { ConditionSummaryFull } from '../condition-summary-full/condition-summary-full';
import {
  ConditionSummaryOptions,
  readConditionSummaryOptions,
} from '../condition-summary-options';
import { ConditionSummarySkeleton } from '../condition-summary-skeleton/condition-summary-skeleton';
import { ConditionSummaryStanding } from '../condition-summary-standing';
import { ConditionSummarySteps } from '../condition-summary-steps/condition-summary-steps';

const TONES = ['danger', 'warning', 'success'] as const;

/** How used it is, in the words of the market. */
@Component({
  selector: 'listing-condition-summary-widget',
  imports: [
    ConditionSummaryBadge,
    ConditionSummaryCompact,
    ConditionSummaryDial,
    ConditionSummaryFull,
    ConditionSummarySkeleton,
    ConditionSummarySteps,
    EmptyState,
    ErrorMessage,
    TextPipe,
  ],
  templateUrl: './condition-summary-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !standing()))`,
  },
})
export class ConditionSummaryWidget {
  private readonly widget = injectWidget<ConditionSummaryOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ConditionStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'full';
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
