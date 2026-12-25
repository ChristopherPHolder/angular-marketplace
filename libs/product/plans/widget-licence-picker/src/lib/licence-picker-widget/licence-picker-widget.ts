import { Component, computed, inject, linkedSignal } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { ChoiceList, ChoiceTiles } from '@marketplace/product/basics/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { PlansStore } from '@marketplace/product/plans/data-access';
import { Choice } from '@marketplace/product/basics/util';
import {
  LicencePickerOptions,
  readLicencePickerOptions,
} from '../licence-picker-options';
import { LicencePickerRow } from '../licence-picker-row';

/** Which rights to buy. */
@Component({
  selector: 'product-licence-picker-widget',
  imports: [Button, ChoiceList, ChoiceTiles, MarketLink, TextPipe, WidgetFrame],
  templateUrl: './licence-picker-widget.html',
  styles: `
    :host {
      display: block;
    }
    .next {
      margin: calc(var(--space) * 4) 0 0;
    }
  `,
})
export class LicencePickerWidget {
  private readonly widget = injectWidget<LicencePickerOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PlansStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'list';
  protected readonly options = readLicencePickerOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly rows = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([name = '', text = '']): LicencePickerRow => ({ name, text }),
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
