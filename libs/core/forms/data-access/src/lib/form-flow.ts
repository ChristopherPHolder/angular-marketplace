import { afterNextRender, inject } from '@angular/core';
import {
  FormFlow,
  FormFlowSettings,
  FormStep,
} from '@marketplace/core/forms/util';
import { FormDrafts } from './form-drafts';

/**
 * A form whose answers survive an accident: whoever leaves halfway finds them
 * again. Call it where `inject()` works.
 *
 * @param form what is being written, such as `orders/claims/open-a-claim`
 */
export function injectFormFlow(
  form: string,
  steps: readonly FormStep[],
  settings?: FormFlowSettings,
): FormFlow {
  const drafts = inject(FormDrafts);
  const flow = new FormFlow(steps, settings);
  drafts.autosave(form, () => (flow.isDone() ? {} : flow.answers()));
  // Only this browser knows the draft, so it comes after what the server sent.
  if (!settings?.start) {
    afterNextRender(() => {
      const draft = drafts.find(form);
      if (draft) flow.answers.set(draft.values);
    });
  }
  return flow;
}
