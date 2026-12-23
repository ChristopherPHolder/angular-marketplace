import { Component, computed, inject } from '@angular/core';
import { AdsStore } from '@marketplace/blocks/ads/data-access';
import { AdsAdLabel } from '@marketplace/blocks/ads/ui';
import { Actions } from '@marketplace/core/actions/util';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Icon } from '@marketplace/design-system/icon';
import { ListingTitlePipe } from '@marketplace/entities/listing/ui';
import { Adding } from '@marketplace/interactions/adding-to-the-bag';
import {
  ShoppableAdOptions,
  readShoppableAdOptions,
} from '../shoppable-ad-options';

/**
 * An ad one can buy from: the picture of a campaign, and what is in it with a
 * button for the bag.
 */
@Component({
  selector: 'blocks-shoppable-ad-widget',
  imports: [
    Adding,
    AdsAdLabel,
    Icon,
    ListingTitlePipe,
    MarketLink,
    MediaImage,
    MoneyPipe,
    TextPipe,
  ],
  templateUrl: './shoppable-ad-widget.html',
  styleUrl: './shoppable-ad-widget.scss',
})
export class ShoppableAdWidget {
  private readonly widget = injectWidget<ShoppableAdOptions>();
  private readonly store = inject(AdsStore);
  private readonly actions = inject(Actions);
  protected readonly options = readShoppableAdOptions(this.widget.options);
  private readonly loaded = this.store.ad({
    placement: this.options.placement,
    position: this.options.position,
  });
  /** Nothing as well when it can't be loaded: nobody misses an ad. */
  protected readonly ad = computed(() =>
    this.loaded.hasValue() ? this.loaded.value() : null,
  );
  /** Not every market has a bag. */
  protected readonly hasBag = computed(() =>
    this.actions.isAvailable('bag.add'),
  );

  protected async add(listingId: string): Promise<void> {
    await this.actions.run({ name: 'bag.add', params: { listingId } });
  }
}
