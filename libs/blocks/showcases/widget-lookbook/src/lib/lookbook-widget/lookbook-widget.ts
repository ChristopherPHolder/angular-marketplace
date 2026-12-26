import { Component, computed, inject } from '@angular/core';
import { ShowcasesStore } from '@marketplace/blocks/showcases/data-access';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { LookbookCollage } from '../lookbook-collage/lookbook-collage';
import { LookbookHotspots } from '../lookbook-hotspots/lookbook-hotspots';
import { LookbookOptions, readLookbookOptions } from '../lookbook-options';

/** Things for sale the way they look together, not one by one. */
@Component({
  selector: 'blocks-lookbook-widget',
  imports: [LookbookCollage, LookbookHotspots, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="listings"
      [isEmpty]="listings.hasValue() && !listings.value().items.length"
      empty="Nothing for sale right now"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t load the listings"
      like="picture"
    >
      <ng-template>
        @switch (design) {
          @case ('collage') {
            <blocks-lookbook-collage [options]="options" [listings]="shown()" />
          }
          @default {
            <blocks-lookbook-hotspots
              [options]="options"
              [listings]="shown()"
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
export class LookbookWidget {
  private readonly widget = injectWidget<LookbookOptions>();
  private readonly store = inject(ShowcasesStore);
  protected readonly design = this.widget.design ?? 'hotspots';
  protected readonly options = readLookbookOptions(this.widget.options);
  protected readonly listings = this.store.listings(() => ({
    filters: { status: 'live' },
    sort: '-publishedAt',
    pageSize: 5,
  }));
  private readonly chosen = this.store.chosenListings(() =>
    this.options.spots.map(({ listing }) => listing),
  );
  /** What is on the picture of the market. Without one, the newest. */
  protected readonly shown = computed(() => {
    const chosen = this.chosen.hasValue() ? this.chosen.value() : [];
    return chosen.length || !this.listings.hasValue()
      ? chosen
      : this.listings.value().items;
  });
}
