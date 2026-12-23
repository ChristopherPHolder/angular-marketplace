import { Component, computed, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { TaskRow } from '@marketplace/entities/task/ui';
import { AssessorsStore } from '@marketplace/insurance/assessors/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'insurance/assessors',
    label: 'Loss assessors',
    hint: 'Who can look, and where.',
  },
  {
    path: 'insurance/assessors/assign-an-assessor',
    label: 'Assign an assessor',
    hint: 'Send the right eyes to the damage.',
  },
  {
    path: 'insurance/assessors/submit-an-assessment',
    label: 'Submit an assessment',
    hint: 'What you saw and what it is worth.',
  },
];

/** Days from job to report. */
@Component({
  selector: 'insurance-assessor-turnaround-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    Slot,
    Stat,
    StatGroup,
    TaskRow,
    TextPipe,
  ],
  templateUrl: './assessor-turnaround-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    ds-stat-group {
      display: block;
      margin-block-end: calc(var(--space) * 8);
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    core-page-links {
      display: block;
      margin-block-start: calc(var(--space) * 8);
    }
  `,
})
export class AssessorTurnaroundPage {
  private readonly store = inject(AssessorsStore);

  protected readonly tasks = this.store.tasks(() => REQUEST);
  protected readonly total = computed(() =>
    this.tasks.hasValue() ? this.tasks.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Assessor turnaround',
      description: 'Days from job to report.',
      isPrivate: true,
    }));
  }
}
