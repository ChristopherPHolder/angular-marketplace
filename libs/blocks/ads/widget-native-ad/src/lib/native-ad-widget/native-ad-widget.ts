import { Component, computed, inject } from '@angular/core';
import { AdsStore } from '@marketplace/blocks/ads/data-access';
import { AdsAdLabel } from '@marketplace/blocks/ads/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { ListingTitlePipe } from '@marketplace/entities/listing/ui';
import { NativeAdOptions, readNativeAdOptions } from '../native-ad-options';

/**
 * An ad in the shape of a search result, to stand between them. Its color and
 * its label tell it apart.
 */
@Component({
  selector: 'blocks-native-ad-widget',
  imports: [
    AdsAdLabel,
    ListingTitlePipe,
    MarketLink,
    MediaImage,
    MoneyPipe,
    TextPipe,
  ],
  templateUrl: './native-ad-widget.html',
  styleUrl: './native-ad-widget.scss',
})
export class NativeAdWidget {
  private readonly widget = injectWidget<NativeAdOptions>();
  private readonly store = inject(AdsStore);
  protected readonly options = readNativeAdOptions(this.widget.options);
  private readonly loaded = this.store.ad({
    placement: this.options.placement,
    position: this.options.position,
  });
  /** Nothing as well when it can't be loaded: nobody misses an ad. */
  protected readonly ad = computed(() =>
    this.loaded.hasValue() ? this.loaded.value() : null,
  );
}
