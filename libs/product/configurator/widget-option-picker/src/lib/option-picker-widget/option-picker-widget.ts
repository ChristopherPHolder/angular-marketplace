import { Component, computed, inject, linkedSignal } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ConfiguratorStore } from '@marketplace/product/configurator/data-access';
import { OptionPickerChoice } from '../option-picker-choice';
import { OptionPickerList } from '../option-picker-list/option-picker-list';
import {
  OptionPickerOptions,
  readOptionPickerOptions,
} from '../option-picker-options';
import { OptionPickerRow } from '../option-picker-row';
import { OptionPickerTiles } from '../option-picker-tiles/option-picker-tiles';

/** One of the versions the seller offers. */
@Component({
  selector: 'product-option-picker-widget',
  imports: [
    Button,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MarketLink,
    OptionPickerList,
    OptionPickerTiles,
    TextPipe,
  ],
  templateUrl: './option-picker-widget.html',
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
    .next {
      margin: calc(var(--space) * 4) 0 0;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !rows().length))`,
  },
})
export class OptionPickerWidget {
  private readonly widget = injectWidget<OptionPickerOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ConfiguratorStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'list';
  protected readonly options = readOptionPickerOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly rows = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([name = '', text = '']): OptionPickerRow => ({ name, text }),
        )
      : [],
  );
  protected readonly choices = computed((): readonly OptionPickerChoice[] =>
    this.rows().map(({ name, text }) => ({ id: name, name, text })),
  );
  protected readonly chosen = linkedSignal(() => this.choices()[0]?.id ?? '');

  protected pick(id: string): void {
    this.chosen.set(id);
  }
}
