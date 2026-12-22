import { Component, computed, inject, linkedSignal } from '@angular/core';
import { Router } from '@angular/router';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Picked } from '@marketplace/interactions/picking-a-variant';
import { VariantsStore } from '@marketplace/listing/variants/data-access';
import { VariantPickerButtons } from '../variant-picker-buttons/variant-picker-buttons';
import { VariantPickerDropdown } from '../variant-picker-dropdown/variant-picker-dropdown';
import { VariantPickerImages } from '../variant-picker-images/variant-picker-images';
import { VariantPickerMatrix } from '../variant-picker-matrix/variant-picker-matrix';
import {
  VariantPickerOptions,
  readVariantPickerOptions,
} from '../variant-picker-options';
import { VariantPickerSkeleton } from '../variant-picker-skeleton/variant-picker-skeleton';
import { VariantPickerSwatches } from '../variant-picker-swatches/variant-picker-swatches';
import { readVariant } from '../variant-picker-variant';

/**
 * Sizes, colours and versions. What somebody picks goes into the address, so
 * the bag and a shared link know it.
 */
@Component({
  selector: 'listing-variant-picker-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    TextPipe,
    VariantPickerButtons,
    VariantPickerDropdown,
    VariantPickerImages,
    VariantPickerMatrix,
    VariantPickerSkeleton,
    VariantPickerSwatches,
  ],
  templateUrl: './variant-picker-widget.html',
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
    .left {
      margin: calc(var(--space) * 2) 0 0;
      color: var(--color-text-muted);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !variants().length))`,
  },
})
export class VariantPickerWidget {
  private readonly widget = injectWidget<VariantPickerOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(VariantsStore);
  private readonly router = inject(Router);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'swatches';
  protected readonly options = readVariantPickerOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly variants = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes['variants']).map(readVariant)
      : [],
  );
  /** The one from the address, or the first one that can be bought. */
  protected readonly picked = linkedSignal((): Picked => {
    const variants = this.variants();
    const asked = this.router.parseUrl(this.router.url).queryParams['variant'];
    const start =
      variants.find(({ id }) => id === asked) ??
      variants.find(({ isAvailable }) => isAvailable);
    return start?.options ?? {};
  });
  protected readonly variant = computed(() =>
    this.variants().find(({ options }) =>
      Object.entries(options).every(
        ([name, value]) => this.picked()[name] === value,
      ),
    ),
  );

  protected pick(picked: Picked): void {
    this.picked.set(picked);
    const address = this.router.parseUrl(this.router.url);
    address.queryParams = {
      ...address.queryParams,
      variant: this.variant()?.id,
    };
    void this.router.navigateByUrl(address, {
      replaceUrl: true,
      scroll: 'manual',
    });
  }
}
