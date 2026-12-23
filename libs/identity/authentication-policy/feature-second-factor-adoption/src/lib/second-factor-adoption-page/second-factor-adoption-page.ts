import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { PolicyRow } from '@marketplace/entities/policy/ui';
import { AuthenticationPolicyStore } from '@marketplace/identity/authentication-policy/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'review', label: 'In review' },
  { status: 'published', label: 'Published' },
  { status: 'retired', label: 'Retired' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'identity/authentication-policy',
    label: 'Sign-in policies',
    hint: 'The rules for passwords and second factors.',
  },
  {
    path: 'identity/authentication-policy/write-a-sign-in-policy',
    label: 'Write a sign-in policy',
    hint: 'State what is required, from whom and from when.',
  },
  {
    path: 'identity/authentication-policy/reset-a-second-factor',
    label: 'Reset a second factor',
    hint: "A lost phone shouldn't lock anyone out for good.",
  },
];

/** Who protects their account with a second factor. */
@Component({
  selector: 'identity-second-factor-adoption-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    PolicyRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './second-factor-adoption-page.html',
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
export class SecondFactorAdoptionPage {
  private readonly store = inject(AuthenticationPolicyStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    review: this.store.count({ status: 'review' }),
    published: this.store.count({ status: 'published' }),
    retired: this.store.count({ status: 'retired' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Second factor adoption',
      description: 'Who protects their account with a second factor.',
      isPrivate: true,
    }));
  }
}
