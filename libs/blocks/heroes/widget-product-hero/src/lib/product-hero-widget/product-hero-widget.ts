import { Component, computed, inject } from '@angular/core';
import { HeroesStore } from '@marketplace/blocks/heroes/data-access';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  ProductHeroOptions,
  readProductHeroOptions,
} from '../product-hero-options';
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
    ProductHeroSingle,
    ProductHeroStage,
    ProductHeroTrio,
    ProductHeroTurning,
    WidgetFrame,
  ],
  template: `
    <core-widget-frame
      [of]="listings"
      [isEmpty]="listings.hasValue() && !listings.value().items.length"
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
              [listings]="listings.value()!.items"
            />
          }
          @case ('stage') {
            <blocks-product-hero-stage
              [options]="options"
              [listings]="onStage()"
            />
          }
          @case ('turning') {
            <blocks-product-hero-turning
              [options]="options"
              [listings]="listings.value()!.items"
            />
          }
          @default {
            <blocks-product-hero-single
              [options]="options"
              [listings]="listings.value()!.items"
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
  protected readonly listings = this.store.listings(() => ({
    filters: { status: 'live' },
    sort: this.options.show === 'newest' ? '-publishedAt' : '-favorites',
    // More than fit on a stage, to find some in different colors.
    pageSize: this.design === 'stage' ? 24 : 3,
  }));
  protected readonly onStage = computed(() =>
    inDifferentColors(this.listings.value()?.items ?? []),
  );
}
