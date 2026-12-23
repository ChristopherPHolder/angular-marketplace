import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Project } from '@marketplace/entities/project/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ProjectTitlePipe } from '../project-title-pipe';

/** Up to four projects next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-project-comparison',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    ProjectTitlePipe,
    TextPipe,
  ],
  templateUrl: './project-comparison.html',
  styleUrl: './project-comparison.scss',
})
export class ProjectComparison {
  readonly projects = input.required<readonly Project[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.projects()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.projects().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    budget: [...this.compared()].sort(
      (a, b) => (b.budget?.amount ?? 0) - (a.budget?.amount ?? 0),
    )[0]?.id,
    spent: [...this.compared()].sort(
      (a, b) => (b.spent?.amount ?? 0) - (a.spent?.amount ?? 0),
    )[0]?.id,
    progress: [...this.compared()].sort(
      (a, b) => (b.progress ?? 0) - (a.progress ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Project): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
