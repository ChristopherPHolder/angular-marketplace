import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Season } from '@marketplace/entities/season/model';
import { SeasonTitlePipe } from '@marketplace/entities/season/ui';

/** Tells one of the season tickets from the others. */
@Component({
  selector: 'venues-season-tickets-page-item',
  imports: [Icon, MarketLink, SeasonTitlePipe],
  template: `<span class="mark"><ds-icon name="bookmark" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="'venues/seasons/season-ticket/' + season().id"
        >{{ season() | seasonTitle }}</a
      >
      <small>
        <span>{{ season().venueName }}</span>
      </small>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    small a {
      color: inherit;
    }
  `,
})
export class SeasonTicketsPageItem {
  readonly season = input.required<Season>();
}
