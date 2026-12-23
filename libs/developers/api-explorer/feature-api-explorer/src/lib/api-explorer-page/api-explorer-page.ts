import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { ApiExplorerStore } from '@marketplace/developers/api-explorer/data-access';
import { ApiKeyRow } from '@marketplace/entities/api-key/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'active', label: 'Active' },
  { status: 'revoked', label: 'Revoked' },
] as const;

/** Every request there is, to try with a test key. */
@Component({
  selector: 'developers-api-explorer-page',
  imports: [
    ApiKeyRow,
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
  ],
  templateUrl: './api-explorer-page.html',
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
export class ApiExplorerPage {
  private readonly store = inject(ApiExplorerStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    active: this.store.count({ status: 'active' }),
    revoked: this.store.count({ status: 'revoked' }),
  };
  protected readonly states = STATES;

  constructor() {
    describePage(() => ({
      title: 'Api explorer',
      description: 'Every request there is, to try with a test key.',
      isPrivate: true,
    }));
  }
}
