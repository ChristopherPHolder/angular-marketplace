import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Guide } from '@marketplace/entities/guide/model';
import { GuideRow } from '@marketplace/entities/guide/ui';
import { UpcomingEventsOptions } from '../upcoming-events-options';

/** Many in little space. */
@Component({
  selector: 'discovery-upcoming-events-compact',
  imports: [GuideRow, TextPipe],
  template: `<ul class="items" [attr.aria-label]="options().title | text">
    @for (item of guides(); track item.id) {
      <li>
        <entity-guide-row
          [guide]="item"
          [link]="'discovery/events/event/' + item.id"
        />
      </li>
    }
  </ul>`,
  styles: `
    :host {
      display: block;
    }
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
})
export class UpcomingEventsCompact {
  readonly options = input.required<UpcomingEventsOptions>();
  readonly guides = input.required<readonly Guide[]>();
}
