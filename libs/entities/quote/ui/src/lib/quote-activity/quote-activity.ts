import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Quote } from '@marketplace/entities/quote/model';

import { QuoteTitlePipe } from '../quote-title-pipe';

/** What happened to one quote and what is still ahead, from its dates. */
@Component({
  selector: 'entity-quote-activity',
  imports: [DatePipe, NumberPipe, QuoteTitlePipe, TextPipe],
  templateUrl: './quote-activity.html',
  styleUrl: './quote-activity.scss',
})
export class QuoteActivity {
  readonly quote = input.required<Quote>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Made', at: this.quote().createdAt },
      { label: 'Valid until', at: this.quote().validUntil },
    ]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
