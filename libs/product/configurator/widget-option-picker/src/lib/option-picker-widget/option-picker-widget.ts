import { Component, computed, inject, linkedSignal } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { ChoiceList, ChoiceTiles } from '@marketplace/product/basics/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { ConfiguratorStore } from '@marketplace/product/configurator/data-access';
import { Choice } from '@marketplace/product/basics/util';
import {
  OptionPickerOptions,
  readOptionPickerOptions,
} from '../option-picker-options';
import { OptionPickerRow } from '../option-picker-row';

/** One of the versions the seller offers. */
@Component({
  selector: 'product-option-picker-widget',
  imports: [Button, ChoiceList, ChoiceTiles, MarketLink, TextPipe, WidgetFrame],
  templateUrl: './option-picker-widget.html',
  styles: `
    :host {
      display: block;
    }
    .next {
      margin: calc(var(--space) * 4) 0 0;
    }
  `,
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
  protected readonly choices = computed((): readonly Choice[] =>
    this.rows().map(({ name, text }) => ({ id: name, name, text })),
  );
  protected readonly chosen = linkedSignal(() => this.choices()[0]?.id ?? '');

  protected pick(id: string): void {
    this.chosen.set(id);
  }
}
