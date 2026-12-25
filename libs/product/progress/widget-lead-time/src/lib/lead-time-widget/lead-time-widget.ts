import { Component, computed, inject } from '@angular/core';
import { numberIn } from '@marketplace/core/catalog/util';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Scale } from '@marketplace/design-system/scale';
import { ProgressStore } from '@marketplace/product/progress/data-access';
import { LeadTimeOptions, readLeadTimeOptions } from '../lead-time-options';
import { LeadTimeStanding } from '../lead-time-standing';

const TONES = ['success', 'warning', 'danger'] as const;

/** How long until it can be had. */
@Component({
  selector: 'product-lead-time-widget',
  imports: [AmountPipe, Scale, TextPipe, WidgetFrame],
  templateUrl: './lead-time-widget.html',
  styles: `
    :host {
      display: block;
    }
    .value {
      margin: 0 0 calc(var(--space) * 2);
      font: 600 1.75rem / 1.2 var(--font-heading);
    }
    .text {
      max-inline-size: 60ch;
      margin: calc(var(--space) * 3) 0 0;
      color: var(--color-text-muted);
    }
  `,
})
export class LeadTimeWidget {
  private readonly widget = injectWidget<LeadTimeOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ProgressStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readLeadTimeOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly value = computed(() =>
    this.listing.hasValue()
      ? numberIn(this.listing.value()?.attributes[this.options.attribute])
      : undefined,
  );
  protected readonly standing = computed((): LeadTimeStanding | undefined => {
    const { levels } = this.options;
    const value = this.value();
    if (value === undefined) return undefined;
    const level = Math.max(
      0,
      levels.findLastIndex(({ from }) => value >= from),
    );
    const { name, text } = levels[level];
    return {
      level,
      name,
      text,
      value,
      tone: TONES[Math.floor((level / levels.length) * TONES.length)],
    };
  });
  private readonly texts = inject(Texts);
  protected readonly names = computed(() =>
    this.options.levels.map(({ name }) => this.texts.text(name)),
  );
}
