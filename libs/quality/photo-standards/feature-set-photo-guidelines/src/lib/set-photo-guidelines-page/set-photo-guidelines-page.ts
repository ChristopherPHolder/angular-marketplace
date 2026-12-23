import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PhotoStandardsStore } from '@marketplace/quality/photo-standards/data-access';
import { STEPS } from '../set-photo-guidelines-steps';

/** What a good product picture looks like here. */
@Component({
  selector: 'quality-set-photo-guidelines-page',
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
  templateUrl: './set-photo-guidelines-page.html',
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
export class SetPhotoGuidelinesPage {
  private readonly store = inject(PhotoStandardsStore);

  protected readonly kept = this.store.settings('set-photo-guidelines');

  protected readonly flow = injectFormFlow(
    'quality/photo-standards/set-photo-guidelines',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Set photo guidelines',
      description: 'What a good product picture looks like here.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('set-photo-guidelines', this.flow.answers()),
    );
  }
}
