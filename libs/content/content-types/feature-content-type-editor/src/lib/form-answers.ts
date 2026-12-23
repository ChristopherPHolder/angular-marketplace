import { Answers, FormValues } from '@marketplace/core/forms/util';
import { Form, FormDraft } from '@marketplace/entities/form/model';

/** What a form about form starts with. */
export function formAnswers(form: Form): FormValues {
  return {
    name: form.name,
    kind: form.kind,
    intro: form.intro,
    button: form.button,
    thanks: form.thanks,
    language: form.language,
    needsAccount: form.needsAccount,
    once: form.once,
    most: form.most,
    opensAt: form.opensAt?.slice(0, 10),
    closesAt: form.closesAt?.slice(0, 10),
  };
}

/** The other way around. What nobody is asked stays as it is. */
export function formChangesFrom(values: FormValues): Partial<FormDraft> {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    kind: answers.choice('kind', 'form'),
    intro: answers.has('intro') ? answers.text('intro') : undefined,
    button: answers.text('button'),
    thanks: answers.text('thanks'),
    language: answers.text('language'),
    needsAccount: answers.isYes('needsAccount'),
    once: answers.isYes('once'),
    most: answers.has('most') ? answers.number('most') : undefined,
    opensAt: answers.has('opensAt') ? answers.text('opensAt') : undefined,
    closesAt: answers.has('closesAt') ? answers.text('closesAt') : undefined,
  };
}
