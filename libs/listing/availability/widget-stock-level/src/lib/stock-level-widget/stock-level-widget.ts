import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readFromPage } from '@marketplace/core/page-state/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  CHOSEN_VARIANT,
  asVariant,
  chosenVariant,
} from '@marketplace/entities/listing/model';
import { AvailabilityStore } from '@marketplace/listing/availability/data-access';
import { StockLevelDial } from '../stock-level-dial/stock-level-dial';
import {
  StockLevelOptions,
  readStockLevelOptions,
} from '../stock-level-options';
import { StockLevelStanding } from '../stock-level-standing';
import { StockLevelSteps } from '../stock-level-steps/stock-level-steps';

const TONES = ['danger', 'warning', 'success'] as const;

/** How many are left, without rushing anybody. */
@Component({
  selector: 'listing-stock-level-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    StockLevelDial,
    StockLevelSteps,
    TextPipe,
  ],
  templateUrl: './stock-level-widget.html',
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
export class StockLevelWidget {
  private readonly widget = injectWidget<StockLevelOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AvailabilityStore);
  private readonly chosen = readFromPage(CHOSEN_VARIANT);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'steps';
  protected readonly options = readStockLevelOptions(this.widget.options);
  protected readonly listing = this.store.listing(() => this.listingId);
  /** Of the size or colour somebody chose elsewhere on the page. */
  protected readonly value = computed(() => {
    const loaded = this.listing.hasValue() ? this.listing.value() : undefined;
    const listing =
      loaded && asVariant(loaded, chosenVariant(loaded, this.chosen()));
    return listing && listing.quantity;
  });
  protected readonly standing = computed((): StockLevelStanding | undefined => {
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
}
