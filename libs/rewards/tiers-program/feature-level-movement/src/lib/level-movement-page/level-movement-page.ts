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
import { UserRow } from '@marketplace/entities/user/ui';
import { TiersProgramStore } from '@marketplace/rewards/tiers-program/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'rewards/tiers-program',
    label: 'Loyalty levels',
    hint: 'The steps of the programme, lowest first.',
  },
  {
    path: 'rewards/tiers-program/design-a-loyalty-level',
    label: 'Design a loyalty level',
    hint: 'Give members a next step worth reaching.',
  },
  {
    path: 'rewards/tiers-program/grant-a-level',
    label: 'Grant a level',
    hint: 'Lift somebody for a time, as a thank you.',
  },
];

/** Who climbed, who slipped and who is close. */
@Component({
  selector: 'rewards-level-movement-page',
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
    TextPipe,
    UserRow,
  ],
  templateUrl: './level-movement-page.html',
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
export class LevelMovementPage {
  private readonly store = inject(TiersProgramStore);

  protected readonly users = this.store.users(() => REQUEST);
  protected readonly total = computed(() =>
    this.users.hasValue() ? this.users.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Level movement',
      description: 'Who climbed, who slipped and who is close.',
      isPrivate: true,
    }));
  }
}
