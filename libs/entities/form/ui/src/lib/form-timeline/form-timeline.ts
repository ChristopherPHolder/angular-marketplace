import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { FORM_KIND_OPTIONS, Form } from '@marketplace/entities/form/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { FormTitlePipe } from '../form-title-pipe';

/** Forms in the order of opens, month by month. */
@Component({
  selector: 'entity-form-timeline',
  imports: [DatePipe, FormTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './form-timeline.html',
  styleUrl: './form-timeline.scss',
})
export class FormTimeline {
  readonly forms = input.required<readonly Form[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.forms()
      .filter((one) => one.opensAt)
      .sort((a, b) => (a.opensAt ?? '').localeCompare(b.opensAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Form[]>();
    for (const one of dated) {
      const month = (one.opensAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly FORM_KIND_OPTIONS = FORM_KIND_OPTIONS;
}
