import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { GroupsStore } from '@marketplace/learning/groups/data-access';
import { STEPS } from '../assign-a-course-steps';

/** Pick the course, the people and the last day. */
@Component({
  selector: 'learning-assign-a-course-page',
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
  templateUrl: './assign-a-course-page.html',
})
export class AssignACoursePage {
  private readonly store = inject(GroupsStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'learning/groups/assign-a-course',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Assign a course',
      description: 'Pick the course, the people and the last day.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('assign-a-course', this.flow.answers(), this.userId()),
    );
  }
}
