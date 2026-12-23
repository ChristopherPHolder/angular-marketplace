import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { VenueEventRow } from '@marketplace/entities/venue-event/ui';
import { ProgramsStore } from '@marketplace/venues/programs/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'announced', label: 'Announced' },
  { status: 'on-sale', label: 'On sale' },
  { status: 'paused', label: 'Not on sale right now' },
] as const;

/** Everything that happens, by day and by stage. */
@Component({
  selector: 'venues-program-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
    VenueEventRow,
  ],
  templateUrl: './program-page.html',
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
export class ProgramPage {
  private readonly store = inject(ProgramsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    announced: this.store.count({ status: 'announced' }),
    'on-sale': this.store.count({ status: 'on-sale' }),
    paused: this.store.count({ status: 'paused' }),
  };
  protected readonly states = STATES;

  constructor() {
    describePage(() => ({
      title: 'Program',
      description: 'Everything that happens, by day and by stage.',
      isPrivate: true,
    }));
  }
}
