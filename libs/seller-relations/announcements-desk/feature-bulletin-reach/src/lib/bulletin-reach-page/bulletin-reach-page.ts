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
import { MessageTemplateRow } from '@marketplace/entities/message-template/ui';
import { AnnouncementsDeskStore } from '@marketplace/seller-relations/announcements-desk/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'review', label: 'Waiting for approval' },
  { status: 'active', label: 'Being sent' },
  { status: 'paused', label: 'Paused' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'seller-relations/announcements-desk',
    label: 'Seller bulletins',
    hint: 'Bulletins drafted, sending and sent.',
  },
  {
    path: 'seller-relations/announcements-desk/write-a-seller-bulletin',
    label: 'Write a seller bulletin',
    hint: 'One clear message with one thing to do.',
  },
  {
    path: 'seller-relations/announcements-desk/target-sellers',
    label: 'Target sellers',
    hint: 'Send news only to those it concerns.',
  },
];

/** Who opened and who acted. */
@Component({
  selector: 'seller-relations-bulletin-reach-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    MessageTemplateRow,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './bulletin-reach-page.html',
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
export class BulletinReachPage {
  private readonly store = inject(AnnouncementsDeskStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    review: this.store.count({ status: 'review' }),
    active: this.store.count({ status: 'active' }),
    paused: this.store.count({ status: 'paused' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Bulletin reach',
      description: 'Who opened and who acted.',
      isPrivate: true,
    }));
  }
}
