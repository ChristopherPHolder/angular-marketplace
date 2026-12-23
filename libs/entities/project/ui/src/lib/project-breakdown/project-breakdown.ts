import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { PROJECT_STATUSES, Project } from '@marketplace/entities/project/model';

/** How many projects there are of each kind and what they add up to. */
@Component({
  selector: 'entity-project-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './project-breakdown.html',
  styleUrl: './project-breakdown.scss',
})
export class ProjectBreakdown {
  readonly projects = input.required<readonly Project[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      PROJECT_STATUSES;
    const all = this.projects();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.budget?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () => this.projects().find((one) => one.budget)?.budget?.currency ?? 'EUR',
  );
}
