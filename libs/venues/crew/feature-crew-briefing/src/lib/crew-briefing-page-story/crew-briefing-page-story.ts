import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  SHIFT_STATUSES,
  Shift,
  ShiftStatus,
} from '@marketplace/entities/shift/model';

const WAY: readonly ShiftStatus[] = ['open', 'planned', 'confirmed', 'done'];

/** What there is to know about this shift. */
@Component({
  selector: 'venues-crew-briefing-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="shift().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (shift().note; as note) {
      <section>
        <h2>{{ 'Note' | text }}</h2>
        <p>{{ note }}</p>
      </section>
    } `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    p {
      max-inline-size: 68ch;
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
  `,
})
export class CrewBriefingPageStory {
  readonly shift = input.required<Shift>();

  protected readonly statuses = SHIFT_STATUSES;
  protected readonly way = WAY;
}
