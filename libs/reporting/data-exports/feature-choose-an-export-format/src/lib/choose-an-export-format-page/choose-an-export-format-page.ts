import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DataExportsStore } from '@marketplace/reporting/data-exports/data-access';
import { STEPS } from '../choose-an-export-format-steps';

/** So the file opens right the first time. */
@Component({
  selector: 'reporting-choose-an-export-format-page',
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
  templateUrl: './choose-an-export-format-page.html',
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
export class ChooseAnExportFormatPage {
  private readonly store = inject(DataExportsStore);

  protected readonly kept = this.store.settings('choose-an-export-format');

  protected readonly flow = injectFormFlow(
    'reporting/data-exports/choose-an-export-format',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Choose an export format',
      description: 'So the file opens right the first time.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('choose-an-export-format', this.flow.answers()),
    );
  }
}
