import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { SandboxStore } from '@marketplace/developers/sandbox/data-access';
import { STEPS } from '../test-data-steps';

/** Say what you want to try, and we make something to try it with. */
@Component({
  selector: 'developers-test-data-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './test-data-page.html',
})
export class TestDataPage {
  private readonly store = inject(SandboxStore);

  protected readonly flow = injectFormFlow(
    'developers/sandbox/test-data',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Test data',
      description:
        'Say what you want to try, and we make something to try it with.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('test-data', this.flow.answers()),
    );
  }
}
