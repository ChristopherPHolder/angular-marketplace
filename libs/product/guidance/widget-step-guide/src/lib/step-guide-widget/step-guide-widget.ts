import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Timeline, TimelineItem } from '@marketplace/design-system/timeline';
import { GuidanceStore } from '@marketplace/product/guidance/data-access';
import { StepGuideOptions, readStepGuideOptions } from '../step-guide-options';
import { StepGuideStep } from '../step-guide-step';

/** How to set it up, one step after the other. */
@Component({
  selector: 'product-step-guide-widget',
  imports: [TextPipe, Timeline, TimelineItem, WidgetFrame],
  templateUrl: './step-guide-widget.html',
  styles: `
    :host {
      display: block;
    }
    b {
      color: var(--color-primary);
      font-size: 0.875rem;
    }
  `,
})
export class StepGuideWidget {
  private readonly widget = injectWidget<StepGuideOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(GuidanceStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readStepGuideOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly steps = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([title = '', text = '']): StepGuideStep => ({ title, text }),
        )
      : [],
  );
}
