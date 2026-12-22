import { Component, computed, input } from '@angular/core';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Category } from '@marketplace/entities/category/model';
import { CategoryTitlePipe } from '@marketplace/entities/category/ui';
import { CategoryBannerOptions } from '../category-banner-options';

/**
 * Pins on the picture lead to the parts of the category. A phone lists their
 * names below.
 */
@Component({
  selector: 'blocks-category-banner-with-image-map',
  imports: [CategoryTitlePipe, MarketLink, MediaImage],
  template: `@let one = chosen()[0];
    <h2>
      <a [coreMarketLink]="'discovery/categories/category/' + one.id">{{
        one | categoryTitle
      }}</a>
    </h2>
    <div class="map">
      <div class="picture">
        @if (one.picture; as picture) {
          <core-media-image
            ratio="auto"
            [picture]="picture"
            [sizes]="{ phone: '100vw', desktop: '80vw' }"
          />
        }
      </div>
      <ol>
        @for (part of inside(); track part.id) {
          <li
            [class.end]="(spots()[$index % spots().length]?.x ?? 0) > 70"
            [style.inset-inline-start.%]="spots()[$index % spots().length]?.x"
            [style.inset-block-start.%]="spots()[$index % spots().length]?.y"
          >
            <a [coreMarketLink]="'discovery/categories/category/' + part.id"
              ><span class="pin" aria-hidden="true">{{ $index + 1 }}</span>
              <span class="name">{{ part | categoryTitle }}</span></a
            >
          </li>
        }
      </ol>
    </div>`,
  styleUrl: './category-banner-with-image-map.scss',
})
export class CategoryBannerWithImageMap {
  readonly options = input.required<CategoryBannerOptions>();
  readonly chosen = input.required<readonly Category[]>();
  readonly inside = input.required<readonly Category[]>();

  /** Texts such as "20 60", as places on the picture. */
  protected readonly spots = computed(() =>
    this.options()
      .spots.map((spot) => spot.split(/\s+/).map(Number))
      .filter(([x, y]) => x >= 0 && x <= 100 && y >= 0 && y <= 100)
      .map(([x, y]) => ({ x, y })),
  );
}
