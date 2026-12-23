import { Component, computed, inject } from '@angular/core';
import {
  PersonalStore,
  personalSetting,
} from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { RecommendationsStore } from '@marketplace/discovery/recommendations/data-access';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import { PickedOptions, readPickedOptions, readPicks } from '../picked-options';

/**
 * Listings an operator picked for a group or one person. For everybody else,
 * and on a page that is kept for all, there is nothing here.
 */
@Component({
  selector: 'discovery-picked-for-your-group-widget',
  imports: [ListingCollection, TextPipe],
  template: `@if (shown().length) {
    @if (!label) {
      <h2>{{ picks().heading | text }}</h2>
    }
    <entity-listing-collection
      like="carousel"
      [label]="picks().heading | text"
      link="listing/details"
      [listings]="shown()"
    />
  }`,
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
  `,
  host: { '[hidden]': '!shown().length' },
})
export class PickedForYourGroupWidget {
  private readonly widget = injectWidget<PickedOptions>();
  protected readonly label = this.widget.label;
  private readonly options = readPickedOptions(this.widget.options);
  protected readonly picks = personalSetting(
    inject(PersonalStore),
    'content:picks',
    readPicks,
  );
  private readonly listings = inject(RecommendationsStore).many(() =>
    this.picks().listings.slice(0, this.options.count),
  );
  protected readonly shown = computed(() =>
    this.listings.hasValue() ? (this.listings.value() ?? []) : [],
  );
}
