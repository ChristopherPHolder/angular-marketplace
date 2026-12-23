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
import { SyncRunRow } from '@marketplace/entities/sync-run/ui';
import { ProvisioningStore } from '@marketplace/identity/provisioning/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'running', label: 'Running' },
  { status: 'succeeded', label: 'Succeeded' },
  { status: 'failed', label: 'Failed' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'identity/provisioning',
    label: 'Provisioning runs',
    hint: 'Each exchange with a directory.',
  },
  {
    path: 'identity/provisioning/set-up-provisioning',
    label: 'Set up provisioning',
    hint: 'People join and leave, and their access follows.',
  },
  {
    path: 'identity/provisioning/map-a-group-to-a-role',
    label: 'Map a group to a role',
    hint: 'Decide access by team, not one by one.',
  },
];

/** Accounts the directory knows, and orphans. */
@Component({
  selector: 'identity-provisioning-coverage-page',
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
    SyncRunRow,
    TextPipe,
  ],
  templateUrl: './provisioning-coverage-page.html',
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
export class ProvisioningCoveragePage {
  private readonly store = inject(ProvisioningStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    running: this.store.count({ status: 'running' }),
    succeeded: this.store.count({ status: 'succeeded' }),
    failed: this.store.count({ status: 'failed' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Provisioning coverage',
      description: 'Accounts the directory knows, and orphans.',
      isPrivate: true,
    }));
  }
}
