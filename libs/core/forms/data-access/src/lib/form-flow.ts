import { afterNextRender, inject } from '@angular/core';
import {
  FormFlow,
  FormFlowSettings,
  FormStep,
  FormValues,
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
  drafts.autosave(form, () =>
    flow.isDone() ? {} : withoutSecrets(steps, flow.answers()),
  );
  drafts.register(form, {
    take: (values) => flow.keep(values),
    asks: () =>
      flow.isDone()
        ? []
        : (flow.current()?.schema.fields.map(({ name }) => name) ?? []),
  });
  // Only this browser knows the draft, so it comes after what the server sent.
  if (!settings?.start) {
    afterNextRender(() => {
      const draft = drafts.find(form);
      if (draft) flow.answers.set(draft.values);
    });
  }
  return flow;
}

/** A password never stays behind in the browser, not even for a moment. */
function withoutSecrets(
  steps: readonly FormStep[],
  answers: FormValues,
): FormValues {
  const secrets = steps
    .flatMap(({ schema }) => schema.fields)
    .filter(({ type }) => type === 'password')
    .map(({ name }) => name);
  return Object.fromEntries(
    Object.entries(answers).filter(([name]) => !secrets.includes(name)),
  );
}
