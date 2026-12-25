import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import { BagStore } from '@marketplace/purchase/bag/data-access';
import {
  SavedForLaterOptions,
  readSavedForLaterOptions,
} from '../saved-for-later-options';

/** What somebody took out of the bag to think about. */
@Component({
  selector: 'purchase-saved-for-later-widget',
  imports: [ListingCollection, TextPipe, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="listings"
      [heading]="label ? '' : options.title"
      [isEmpty]="!shown().length"
      empty="You have kept nothing for later"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t load the listings"
      like="tile"
      [count]="4"
    >
      <ng-template>
        <entity-listing-collection
          [like]="like"
          [label]="options.title | text"
          link="listing/details"
          [all]="shown()"
        />
      </ng-template>
    </core-widget-frame>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class SavedForLaterWidget {
  private readonly widget = injectWidget<SavedForLaterOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BagStore);
  protected readonly design = this.widget.design ?? 'rows';
  protected readonly options = readSavedForLaterOptions(this.widget.options);
  protected readonly listings = this.store.savedForLater();
  protected readonly shown = computed(() =>
    (this.listings.hasValue() ? (this.listings.value() ?? []) : []).slice(
      0,
      this.options.count,
    ),
  );
  protected readonly like = this.design === 'carousel' ? 'carousel' : 'rows';
}
