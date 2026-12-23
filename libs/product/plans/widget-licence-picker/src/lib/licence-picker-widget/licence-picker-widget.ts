import { Component, computed, inject, linkedSignal } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PlansStore } from '@marketplace/product/plans/data-access';
import { LicencePickerChoice } from '../licence-picker-choice';
import { LicencePickerList } from '../licence-picker-list/licence-picker-list';
import {
  LicencePickerOptions,
  readLicencePickerOptions,
} from '../licence-picker-options';
import { LicencePickerRow } from '../licence-picker-row';
import { LicencePickerTiles } from '../licence-picker-tiles/licence-picker-tiles';

/** Which rights to buy. */
@Component({
  selector: 'product-licence-picker-widget',
  imports: [
    Button,
    EmptyState,
    ErrorMessage,
    LicencePickerList,
    LicencePickerTiles,
    LoadingState,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './licence-picker-widget.html',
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
  protected readonly choices = computed((): readonly LicencePickerChoice[] =>
    this.rows().map(({ name, text }) => ({ id: name, name, text })),
  );
  protected readonly chosen = linkedSignal(() => this.choices()[0]?.id ?? '');

  protected pick(id: string): void {
    this.chosen.set(id);
  }
}
