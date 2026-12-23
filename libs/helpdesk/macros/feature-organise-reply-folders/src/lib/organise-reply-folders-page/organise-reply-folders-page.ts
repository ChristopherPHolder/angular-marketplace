import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MacrosStore } from '@marketplace/helpdesk/macros/data-access';
import { STEPS } from '../organise-reply-folders-steps';

/** Keep replies where agents will look for them. */
@Component({
  selector: 'helpdesk-organise-reply-folders-page',
  imports: [
    Alert,
    FormFlowView,
    LoadFailure,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './organise-reply-folders-page.html',
  styles: `
    ds-loading-state {
      display: block;
      max-inline-size: 42rem;
    }
    ds-alert {
      margin-block-end: calc(var(--space) * 4);
    }
  `,
})
export class OrganiseReplyFoldersPage {
  private readonly store = inject(MacrosStore);

  protected readonly kept = this.store.settings('organise-reply-folders');

  protected readonly flow = injectFormFlow(
    'helpdesk/macros/organise-reply-folders',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Organise reply folders',
      description: 'Keep replies where agents will look for them.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('organise-reply-folders', this.flow.answers()),
    );
  }
}
