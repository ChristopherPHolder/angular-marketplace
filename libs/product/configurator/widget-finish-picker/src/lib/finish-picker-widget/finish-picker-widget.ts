import { Component, computed, inject, linkedSignal } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ConfiguratorStore } from '@marketplace/product/configurator/data-access';
import { FinishPickerChoice } from '../finish-picker-choice';
import { FinishPickerList } from '../finish-picker-list/finish-picker-list';
import {
  FinishPickerOptions,
  readFinishPickerOptions,
} from '../finish-picker-options';
import { FinishPickerRow } from '../finish-picker-row';
import { FinishPickerTiles } from '../finish-picker-tiles/finish-picker-tiles';

/** The surface or colour it can be made in. */
@Component({
  selector: 'product-finish-picker-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    FinishPickerList,
    FinishPickerTiles,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './finish-picker-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !rows().length))`,
  },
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
  protected readonly choices = computed((): readonly FinishPickerChoice[] =>
    this.rows().map(({ name, text }) => ({ id: name, name, text })),
  );
  protected readonly chosen = linkedSignal(() => this.choices()[0]?.id ?? '');

  protected pick(id: string): void {
    this.chosen.set(id);
  }
}
