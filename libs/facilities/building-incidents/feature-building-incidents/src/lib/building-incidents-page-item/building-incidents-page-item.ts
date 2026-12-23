import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Incident } from '@marketplace/entities/incident/model';
import { IncidentTitlePipe } from '@marketplace/entities/incident/ui';

/** Tells one of the incidents from the others. */
@Component({
  selector: 'facilities-building-incidents-page-item',
  imports: [Icon, IncidentTitlePipe, MarketLink],
  template: `<span class="mark"><ds-icon name="activity" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'facilities/building-incidents/building-incident/' + incident().id
        "
        >{{ incident() | incidentTitle }}</a
      >
      <small>
        <span>{{ incident().reporterName }}</span>
        @if (incident().assigneeId) {
          <span>{{ incident().assigneeName }}</span>
        }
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
export class BuildingIncidentsPageItem {
  readonly incident = input.required<Incident>();
}
