import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ExercisesStore } from '@marketplace/learning/exercises/data-access';
import { STEPS } from '../exercise-steps';

/** A few questions on the lesson. Wrong answers don't count against you. */
@Component({
  selector: 'learning-exercise-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './exercise-page.html',
})
export class ExercisePage {
  private readonly store = inject(ExercisesStore);

  protected readonly flow = injectFormFlow(
    'learning/exercises/exercise',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Exercise',
      description:
        'A few questions on the lesson. Wrong answers don’t count against you.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('exercise', this.flow.answers()),
    );
  }
}
