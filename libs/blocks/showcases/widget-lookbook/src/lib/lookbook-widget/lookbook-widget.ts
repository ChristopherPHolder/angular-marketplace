import { Component, computed, inject } from '@angular/core';
import { ShowcasesStore } from '@marketplace/blocks/showcases/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { LookbookCollage } from '../lookbook-collage/lookbook-collage';
import { LookbookHotspots } from '../lookbook-hotspots/lookbook-hotspots';
import { LookbookOptions, readLookbookOptions } from '../lookbook-options';

/** Things for sale the way they look together, not one by one. */
@Component({
  selector: 'blocks-lookbook-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    LookbookCollage,
    LookbookHotspots,
    TextPipe,
  ],
  template: `@if (listings.hasValue()) {
      @if (!listings.value().items.length) {
        <ds-empty-state
          [heading]="'Nothing for sale right now' | text"
          [level]="3"
        />
      } @else {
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
      }
    } @else if (listings.error()) {
      <core-error-message
        message="We couldn’t load the listings"
        (retry)="listings.reload()"
      />
    } @else {
      <ds-loading-state like="picture" [label]="'Loading' | text" />
    }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((listings.hasValue() && !listings.value().items.length))`,
  },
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
