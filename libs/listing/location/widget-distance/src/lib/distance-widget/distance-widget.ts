import { Component, computed, inject, signal } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LocationStore } from '@marketplace/listing/location/data-access';
import { DistanceAnswer } from '../distance-answer';
import { DistanceCompact } from '../distance-compact/distance-compact';
import { DistanceExamples } from '../distance-examples/distance-examples';
import { DistanceFull } from '../distance-full/distance-full';
import { DistanceKnown } from '../distance-known';
import { DistanceOneLine } from '../distance-one-line/distance-one-line';
import { DistanceOptions, readDistanceOptions } from '../distance-options';
import { DistancePanel } from '../distance-panel/distance-panel';
import { DistanceSkeleton } from '../distance-skeleton/distance-skeleton';

/** Whether it can be brought or picked up where somebody lives. */
@Component({
  selector: 'listing-distance-widget',
  imports: [
    DistanceCompact,
    DistanceExamples,
    DistanceFull,
    DistanceOneLine,
    DistancePanel,
    DistanceSkeleton,
    EmptyState,
    ErrorMessage,
    TextPipe,
  ],
  templateUrl: './distance-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !known().length))`,
  },
})
export class DistanceWidget {
  private readonly widget = injectWidget<DistanceOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LocationStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'full';
  protected readonly options = readDistanceOptions(this.widget.options);
  protected readonly listing = this.store.listing(() => this.listingId);
  protected readonly known = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([name = '', note = '']): DistanceKnown => ({ name, note }),
        )
      : [],
  );
  protected readonly answer = signal<DistanceAnswer | undefined>(undefined);

  /** Fits when something we know has every word of it. */
  protected check(asked: string): void {
    const words = asked.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return this.answer.set(undefined);
    const known = this.known().find(({ name }) =>
      words.every((word) => name.toLowerCase().includes(word)),
    );
    this.answer.set({
      asked,
      isGood: Boolean(known),
      text: known
        ? 'Yes, it comes to {answer}'
        : 'The seller doesn’t say anything about {answer}. Ask them',
      note: known?.note ?? '',
    });
  }
}
