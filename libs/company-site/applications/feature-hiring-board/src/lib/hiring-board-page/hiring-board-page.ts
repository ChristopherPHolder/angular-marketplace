import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { Hiring } from '@marketplace/company-site/applications/data-access';
import {
  ON_THE_BOARD,
  boardOf,
  countLate,
} from '@marketplace/company-site/applications/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { ListEmpty, ListFilters } from '@marketplace/core/tables/ui';
import { ListFilter } from '@marketplace/core/tables/util';
import { Button } from '@marketplace/design-system/button';
import {
  Kanban,
  KanbanColumn,
  KanbanMove,
} from '@marketplace/design-system/kanban';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  averageScore,
  isAnswerLate,
  JOB_APPLICATION_KIND,
  JobApplication,
  JobApplicationStatus,
} from '@marketplace/entities/job-application/model';

/**
 * Everybody on their way to a contract, one column for each step. Who can't go
 * somewhere goes back to where they were, and the page says why.
 */
@Component({
  selector: 'company-site-hiring-board-page',
  imports: [
    Button,
    DatePipe,
    ErrorMessage,
    Kanban,
    Link,
    ListEmpty,
    ListFilters,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './hiring-board-page.html',
  styleUrl: './hiring-board-page.scss',
})
export class HiringBoardPage {
  private readonly hiring = inject(Hiring);
  private readonly texts = inject(Texts);
  private readonly jobs = this.hiring.jobs();

  protected readonly address = injectListAddress({
    sort: 'updatedAt',
    filters: ['jobId'],
    pageSize: 100,
  });
  protected readonly loaded = this.hiring.applicants(() => {
    const request = this.address.request();
    return {
      ...request,
      filters: { ...request.filters, status: ON_THE_BOARD.join(',') },
    };
  });
  private readonly found = computed(() =>
    this.loaded.hasValue() ? this.loaded.value().items : [],
  );
  /** Moves right away. What the backend refuses goes back. */
  protected readonly columns = linkedSignal(
    (): readonly KanbanColumn<JobApplication>[] =>
      boardOf(this.found()).map((column) => ({
        ...column,
        label: this.texts.text(column.label),
      })),
  );
  protected readonly late = computed(() => countLate(this.found()));
  protected readonly moving = new Attempt();
  protected readonly isTooFar = signal(false);
  protected readonly canChange = inject(Permissions).can(
    'company-site.applications.manage',
  );
  protected readonly fields = computed((): readonly ListFilter[] => [
    {
      name: 'jobId',
      label: 'Job',
      isMain: true,
      options: this.jobs.hasValue()
        ? this.jobs.value().items.map(({ id, title }) => ({
            value: id,
            label: title,
          }))
        : [],
    },
  ]);

  constructor() {
    describePage(() => ({ title: 'Hiring board', isPrivate: true }));
  }

  protected readonly isLate = isAnswerLate;
  protected readonly handleLabel = ({ name }: JobApplication): string =>
    this.texts.text('Move {name}', { name });
  protected readonly placeText = (
    { name }: JobApplication,
    column: string,
    place: number,
    total: number,
  ): string =>
    this.texts.text('{name}, {column}, {place} of {total}', {
      name,
      column,
      place,
      total,
    });
  protected scoreOf({ scores }: JobApplication): number | undefined {
    return averageScore(scores);
  }

  protected async move({
    card,
    to,
  }: KanbanMove<JobApplication>): Promise<void> {
    const value = to.column as JobApplicationStatus;
    // Within a column, the longest wait stays first.
    const isSame = value === card.status;
    this.isTooFar.set(!isSame && !JOB_APPLICATION_KIND.canBecome(card, value));
    if (isSame || this.isTooFar()) return this.putBack();
    const isDone = await this.moving.run(() =>
      this.hiring.decide(card, { value }),
    );
    if (!isDone) this.putBack();
  }

  private putBack(): void {
    this.columns.set(
      boardOf(this.found()).map((column) => ({
        ...column,
        label: this.texts.text(column.label),
      })),
    );
  }
}
