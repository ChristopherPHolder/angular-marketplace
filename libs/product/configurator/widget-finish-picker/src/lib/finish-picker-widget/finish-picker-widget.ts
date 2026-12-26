import { Component, computed, inject, linkedSignal } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { ChoiceList, ChoiceTiles } from '@marketplace/product/basics/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { ConfiguratorStore } from '@marketplace/product/configurator/data-access';
import { Choice } from '@marketplace/product/basics/util';
import {
  FinishPickerOptions,
  readFinishPickerOptions,
} from '../finish-picker-options';
import { FinishPickerRow } from '../finish-picker-row';

/** The surface or colour it can be made in. */
@Component({
  selector: 'product-finish-picker-widget',
  imports: [ChoiceList, ChoiceTiles, WidgetFrame],
  templateUrl: './finish-picker-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class FinishPickerWidget {
  private readonly widget = injectWidget<FinishPickerOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ConfiguratorStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'list';
  protected readonly options = readFinishPickerOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly rows = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([name = '', text = '']): FinishPickerRow => ({ name, text }),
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
