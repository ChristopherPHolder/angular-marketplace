import { Component, computed, inject } from '@angular/core';
import { numberIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Scale } from '@marketplace/design-system/scale';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ProgressStore } from '@marketplace/product/progress/data-access';
import { LeadTimeOptions, readLeadTimeOptions } from '../lead-time-options';
import { LeadTimeStanding } from '../lead-time-standing';

const TONES = ['success', 'warning', 'danger'] as const;

/** How long until it can be had. */
@Component({
  selector: 'product-lead-time-widget',
  imports: [
    AmountPipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    Scale,
    TextPipe,
  ],
  templateUrl: './lead-time-widget.html',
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
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !standing()))`,
  },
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
