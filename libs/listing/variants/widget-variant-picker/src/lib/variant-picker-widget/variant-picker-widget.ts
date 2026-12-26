import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { shareWithPage } from '@marketplace/core/page-state/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  CHOSEN_VARIANT,
  chosenVariant,
  listingVariants,
} from '@marketplace/entities/listing/model';
import { Picked } from '@marketplace/interactions/picking-a-variant';
import { VariantsStore } from '@marketplace/listing/variants/data-access';
import { VariantPickerButtons } from '../variant-picker-buttons/variant-picker-buttons';
import { VariantPickerImages } from '../variant-picker-images/variant-picker-images';
import { VariantPickerMatrix } from '../variant-picker-matrix/variant-picker-matrix';
import {
  VariantPickerOptions,
  readVariantPickerOptions,
} from '../variant-picker-options';
import { VariantPickerSwatches } from '../variant-picker-swatches/variant-picker-swatches';

/**
 * Sizes, colours and versions. The pictures, the price and the bag follow what
 * somebody picks, and so does a shared link.
 */
@Component({
  selector: 'listing-variant-picker-widget',
  imports: [
    LoadingState,
    TextPipe,
    VariantPickerButtons,
    VariantPickerImages,
    VariantPickerMatrix,
    VariantPickerSwatches,
    WidgetFrame,
  ],
  templateUrl: './variant-picker-widget.html',
  styles: `
    :host {
      display: block;
    }
    .left {
      margin: calc(var(--space) * 2) 0 0;
      color: var(--color-text-muted);
    }
  `,
})
export class VariantPickerWidget {
  private readonly widget = injectWidget<VariantPickerOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(VariantsStore);
  protected readonly chosen = shareWithPage(CHOSEN_VARIANT);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'swatches';
  protected readonly options = readVariantPickerOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly variants = computed(() => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    return listing ? listingVariants(listing) : [];
  });
  /** The same one the other widgets of the page show, also before anybody chose. */
  protected readonly variant = computed(() =>
    chosenVariant(
      this.listing.hasValue() ? this.listing.value() : undefined,
      this.chosen(),
    ),
  );
  protected readonly picked = computed(
    (): Picked => this.variant()?.options ?? {},
  );
}
