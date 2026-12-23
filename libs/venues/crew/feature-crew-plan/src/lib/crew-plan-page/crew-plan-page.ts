import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { ShiftRow } from '@marketplace/entities/shift/ui';
import { CrewStore } from '@marketplace/venues/crew/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'open', label: 'Nobody yet' },
  { status: 'planned', label: 'Planned' },
  { status: 'confirmed', label: 'Confirmed' },
  { status: 'offered', label: 'To swap' },
] as const;

/** Who stands where and when, and which place is still free. */
@Component({
  selector: 'venues-crew-plan-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    ShiftRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './crew-plan-page.html',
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
  `,
})
export class CrewPlanPage {
  private readonly store = inject(CrewStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    open: this.store.count({ status: 'open' }),
    planned: this.store.count({ status: 'planned' }),
    confirmed: this.store.count({ status: 'confirmed' }),
    offered: this.store.count({ status: 'offered' }),
  };
  protected readonly states = STATES;

  constructor() {
    describePage(() => ({
      title: 'Crew plan',
      description: 'Who stands where and when, and which place is still free.',
      isPrivate: true,
    }));
  }
}
