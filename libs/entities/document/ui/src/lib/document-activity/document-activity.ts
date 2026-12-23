import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Document } from '@marketplace/entities/document/model';

import { DocumentTitlePipe } from '../document-title-pipe';

/** What happened to one document and what is still ahead, from its dates. */
@Component({
  selector: 'entity-document-activity',
  imports: [DatePipe, DocumentTitlePipe, NumberPipe, TextPipe],
  templateUrl: './document-activity.html',
  styleUrl: './document-activity.scss',
})
export class DocumentActivity {
  readonly document = input.required<Document>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Valid from', at: this.document().startsAt },
      { label: 'Valid until', at: this.document().endsAt },
      { label: 'Keep until', at: this.document().keepUntil },
      { label: 'Updated', at: this.document().updatedAt },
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
