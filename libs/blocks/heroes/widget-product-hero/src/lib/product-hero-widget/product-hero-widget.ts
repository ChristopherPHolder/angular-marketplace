import { Component, computed, inject } from '@angular/core';
import { HeroesStore } from '@marketplace/blocks/heroes/data-access';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ProductHeroOptions,
  readProductHeroOptions,
} from '../product-hero-options';
import { ProductHeroScrolled } from '../product-hero-scrolled/product-hero-scrolled';
import { ProductHeroSingle } from '../product-hero-single/product-hero-single';
import {
  ProductHeroStage,
  inDifferentColors,
} from '../product-hero-stage/product-hero-stage';
import { ProductHeroTurning } from '../product-hero-turning/product-hero-turning';
import { ProductHeroTrio } from '../product-hero-trio/product-hero-trio';

/** One thing the page is about, larger than anything else on it. */
@Component({
  selector: 'blocks-product-hero-widget',
  imports: [
    ProductHeroScrolled,
    ProductHeroSingle,
    ProductHeroStage,
    ProductHeroTrio,
    ProductHeroTurning,
    WidgetFrame,
  ],
  template: `
    <core-widget-frame
      [of]="options.listing ? chosen : listings"
      [isEmpty]="hasFound() && !items().length"
      empty="Nothing for sale right now"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t load the listings"
      [like]="design === 'stage' ? 'bar' : 'picture'"
      [size]="design === 'stage' ? STAGE : undefined"
    >
      <ng-template>
        @switch (design) {
          @case ('trio') {
            <blocks-product-hero-trio
              [options]="options"
              [listings]="items()"
            />
          }
          @case ('stage') {
            <blocks-product-hero-stage
              [options]="options"
              [listings]="onStage()"
            />
          }
          @case ('scrolled') {
            <blocks-product-hero-scrolled
              [options]="options"
              [listing]="items()[0]"
            />
          }
          @case ('turning') {
            <blocks-product-hero-turning
              [options]="options"
              [listings]="items()"
            />
          }
          @default {
            <blocks-product-hero-single
              [options]="options"
              [listings]="items()"
            />
          }
        }
      </ng-template>
    </core-widget-frame>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class ProductHeroWidget {
  private readonly widget = injectWidget<ProductHeroOptions>();
  private readonly store = inject(HeroesStore);
  protected readonly design = this.widget.design ?? 'single';
  /** As high as `product-hero-stage.scss` makes it. */
  protected readonly STAGE = 'clamp(40rem, var(--hero-height, 40rem), 60rem)';
  protected readonly options = readProductHeroOptions(this.widget.options);
  protected readonly listings = this.store.listings(() =>
    this.options.listing
      ? undefined
      : {
          filters: { status: 'live' },
          sort: this.options.show === 'newest' ? '-publishedAt' : '-favorites',
          // More than fit on a stage, to find some in different colors.
          pageSize: this.design === 'stage' ? 24 : 3,
        },
  );
  protected readonly chosen = this.store.chosenListings(() =>
    this.options.listing ? [this.options.listing] : [],
  );
  protected readonly items = computed((): readonly Listing[] => {
    if (this.options.listing) {
      return this.chosen.hasValue() ? (this.chosen.value() ?? []) : [];
    }
    return this.listings.hasValue() ? (this.listings.value()?.items ?? []) : [];
  });
  protected readonly hasFound = computed(() =>
    this.options.listing ? this.chosen.hasValue() : this.listings.hasValue(),
  );
  protected readonly onStage = computed(() => inDifferentColors(this.items()));
}
