import type { DemoStart } from '@marketplace/sources/demo/connection';
import {
  type Chance,
  MADE_UP_FORMS,
  formAbout,
} from '@marketplace/sources/made-up/world';
import type { Form } from '@marketplace/entities/form/model';

/** Without what is worked out each time: names that follow from the rest. */
export type FormRecord = Omit<Form, 'ownerName'>;

/** Forms on the first day, the same ones every time the server starts. */
export function makeForms(
  demo: DemoStart,
  chance: Chance,
): readonly FormRecord[] {
  const { language } = demo.world;
  return count(MADE_UP_FORMS, (number) => {
    const form = formAbout(language, number - 1);
    const status =
      form.answers || form.kind === 'content-type' ? 'open' : 'draft';
    return {
      ...form,
      id: `demo:${number}`,
      status,
      language,
      needsAccount: false,
      once: form.kind === 'poll' || form.kind === 'survey',
      opensAt:
        form.kind === 'form' || status === 'draft' ? undefined : demo.at(-45),
      closesAt:
        form.kind === 'survey' || form.kind === 'poll'
          ? demo.at(status === 'draft' ? 60 : 24)
          : undefined,
      ownerId: chance.pick(['demo:3', 'demo:27', 'demo:54']),
      opened: Math.round(form.answers * (1.2 + chance.next())),
      updatedAt: demo.at(-chance.between(1, 60)),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
