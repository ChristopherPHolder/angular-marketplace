import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Form } from '@marketplace/entities/form/model';

import { FormTitlePipe } from '../form-title-pipe';

/** What happened to one form and what is still ahead, from its dates. */
@Component({
  selector: 'entity-form-activity',
  imports: [DatePipe, FormTitlePipe, NumberPipe, TextPipe],
  templateUrl: './form-activity.html',
  styleUrl: './form-activity.scss',
})
export class FormActivity {
  readonly form = input.required<Form>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Opens', at: this.form().opensAt },
      { label: 'Closes', at: this.form().closesAt },
      { label: 'Changed', at: this.form().updatedAt },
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
