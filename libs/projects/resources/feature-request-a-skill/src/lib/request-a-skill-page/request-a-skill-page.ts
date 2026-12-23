import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ResourcesStore } from '@marketplace/projects/resources/data-access';
import { STEPS } from '../request-a-skill-steps';

/** Ask for somebody who can do what your team cannot. */
@Component({
  selector: 'projects-request-a-skill-page',
  imports: [
    Button,
    FormFlowView,
    FormSuccess,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './request-a-skill-page.html',
})
export class RequestASkillPage {
  private readonly store = inject(ResourcesStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'projects/resources/request-a-skill',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Request a skill',
      description: 'Ask for somebody who can do what your team cannot.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('request-a-skill', this.flow.answers(), this.userId()),
    );
  }
}
