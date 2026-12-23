import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  LIVE_SHOW_STATUSES,
  LiveShow,
  LiveShowStatus,
} from '@marketplace/entities/live-show/model';

const WAY: readonly LiveShowStatus[] = ['scheduled', 'live', 'ended'];

/** What there is to know about this live show. */
@Component({
  selector: 'live-replay-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="liveShow().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (liveShow().description; as description) {
      <section>
        <h2>{{ 'What it is about' | text }}</h2>
        <p>{{ description }}</p>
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
export class ReplayPageStory {
  readonly liveShow = input.required<LiveShow>();

  protected readonly statuses = LIVE_SHOW_STATUSES;
  protected readonly way = WAY;
}
