import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Absence } from '@marketplace/entities/absence/model';
import { AbsenceTitlePipe } from '@marketplace/entities/absence/ui';

/** Tells one of the absences from the others. */
@Component({
  selector: 'staff-absences-page-item',
  imports: [AbsenceTitlePipe, Icon, MarketLink],
  template: `<span class="mark"><ds-icon name="calendar" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="'staff/absences/absence/' + absence().id"
        >{{ absence() | absenceTitle }}</a
      >
      <small>
        <span>{{ absence().userName }}</span>
        @if (absence().standInId) {
          <span>{{ absence().standInName }}</span>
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
export class AbsencesPageItem {
  readonly absence = input.required<Absence>();
}
