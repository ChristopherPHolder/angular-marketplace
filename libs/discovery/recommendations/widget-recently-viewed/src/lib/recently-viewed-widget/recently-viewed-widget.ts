import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  injectPreferences,
  injectWidget,
} from '@marketplace/core/widgets/util';
import { SeenListings } from '@marketplace/discovery/recommendations/data-access';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import {
  RecentlyViewedOptions,
  readRecentlyViewedOptions,
} from '../recently-viewed-options';
import { WidgetFrame } from '@marketplace/core/widgets/ui';

/** What somebody looked at before, in case it was the right one after all. */
@Component({
  selector: 'discovery-recently-viewed-widget',
  imports: [ListingCollection, TextPipe, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="listings"
      [heading]="label ? '' : options.title"
      [isEmpty]="!shown().length"
      empty="What you open shows up here"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t load the listings"
      like="tile"
      [count]="4"
    >
      <ng-template>
        @if (options.howMany === 'ask') {
          <label class="how-many">
            {{ 'How many' | text }}
            <select (change)="choose($event)">
              @for (count of COUNTS; track count) {
                <option [value]="count" [selected]="count === wanted()">
                  {{ count }}
                </option>
              }
            </select>
          </label>
        }
        <entity-listing-collection
          [like]="like"
          [card]="options.card === 'simple' ? 'minimal' : undefined"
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
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 var(--text-section, 1.375rem) / 1.2 var(--font-heading);
      letter-spacing: -0.02em;
      text-wrap: balance;
    }
    .how-many {
      display: block;
      text-align: end;
      color: var(--color-text-muted);
    }
  `,
})
export class RecentlyViewedWidget {
  private readonly widget = injectWidget<RecentlyViewedOptions>();
  protected readonly label = this.widget.label;
  private readonly seen = inject(SeenListings);
  private readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'rows';
  protected readonly options = readRecentlyViewedOptions(this.widget.options);
  protected readonly listings = this.seen.list();
  protected readonly own = injectPreferences(({ count }) => Number(count));
  /** What they chose, or what the market wants. */
  protected readonly wanted = computed(() => this.own() || this.options.count);
  protected readonly COUNTS = [3, 6, 12, 24];
  protected readonly shown = computed(() =>
    (this.listings.hasValue() ? (this.listings.value() ?? []) : [])
      .filter(({ id }) => id !== this.listingId)
      .slice(0, this.wanted()),
  );
  protected readonly like = this.design === 'carousel' ? 'carousel' : 'rows';

  protected choose(event: Event): void {
    this.own.choose({
      count: Number((event.target as HTMLSelectElement).value),
    });
  }
}
