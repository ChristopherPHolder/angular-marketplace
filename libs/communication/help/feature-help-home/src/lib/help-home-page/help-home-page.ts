import { Component, inject } from '@angular/core';
import { HelpStore } from '@marketplace/communication/help/data-access';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { GuideCard } from '@marketplace/entities/guide/ui';

const REQUEST: ListRequest = { pageSize: 6 };

/** Most answers are here already. If not, write to us. */
@Component({
  selector: 'communication-help-home-page',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    GuideCard,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './help-home-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    section {
      display: block;
      margin-block-start: calc(var(--space) * 8);
    }
    section h2 {
      margin-block-end: var(--space);
      font-size: 1.125rem;
    }
    section p {
      max-inline-size: 65ch;
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class HelpHomePage {
  private readonly store = inject(HelpStore);

  protected readonly list = this.store.list(() => REQUEST);

  constructor() {
    describePage(() => ({
      title: 'Help home',
      description: 'Most answers are here already. If not, write to us.',
    }));
  }
}
