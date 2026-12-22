import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Guide } from '@marketplace/entities/guide/model';
import { GuideCard } from '@marketplace/entities/guide/ui';

/** The newest guides. */
@Component({
  selector: 'discovery-event-calendar-page-main-section',
  imports: [EmptyState, GuideCard, TextPipe],
  template: `<h2>{{ 'The newest' | text }}</h2>
    @if (items().length) {
      <ul>
        @for (guide of items(); track guide.id) {
          <li>
            <entity-guide-card
              [guide]="guide"
              [link]="'discovery/events/event/' + guide.id"
            />
          </li>
        }
      </ul>
    } @else {
      <ds-empty-state
        icon="file"
        [level]="3"
        [heading]="'Nothing here yet' | text"
      >
        <p>{{ 'What is new shows up here first.' | text }}</p>
      </ds-empty-state>
    }`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font-family: var(--font-heading);
      font-size: 1.375rem;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr));
      gap: calc(var(--space) * 5);
      margin: 0;
      padding: 0;
      list-style: none;
    }
  `,
})
export class EventCalendarPageMainSection {
  readonly items = input.required<readonly Guide[]>();
}
