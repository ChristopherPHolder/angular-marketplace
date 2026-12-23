import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  FORM_KIND_OPTIONS,
  FORM_STATUSES,
  Form,
} from '@marketplace/entities/form/model';

/** How many forms there are of each kind and what they add up to. */
@Component({
  selector: 'entity-form-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './form-breakdown.html',
  styleUrl: './form-breakdown.scss',
})
export class FormBreakdown {
  readonly forms = input.required<readonly Form[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? FORM_STATUSES : FORM_KIND_OPTIONS;
    const all = this.forms();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.most ?? 0), 0),
      };
    });
  });
}
