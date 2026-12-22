import type { DemoStart } from '@marketplace/sources/demo/connection';
import {
  type Chance,
  MADE_UP_FORMS,
  answersTo,
  formAbout,
} from '@marketplace/sources/made-up/world';
import type { FormAnswer } from '@marketplace/entities/form-answer/model';

/** Without what is worked out each time: names that follow from the rest. */
export type FormAnswerRecord = Omit<FormAnswer, 'formName' | 'personName'>;

const SOMEBODY = { en: 'Somebody', de: 'Jemand', es: 'Alguien' };

/** Answers on the first day, the same ones every time the server starts. */
export function makeFormAnswers(
  demo: DemoStart,
  chance: Chance,
): readonly FormAnswerRecord[] {
  const { language, people } = demo.world;
  let total = 0;
  return count(MADE_UP_FORMS, (number) => number).flatMap((number) => {
    const { questions, answers, kind } = formAbout(language, number - 1);
    return count(answers, () => {
      const person = people[chance.between(0, people.length - 1)];
      const isKnown = chance.happens(0.6);
      const sent = chance.mostlyLow(0.1, 44);
      const values = answersTo(questions, language, chance, person);
      return {
        id: `demo:${++total}`,
        formId: `demo:${number}`,
        status:
          kind === 'form'
            ? chance.weighted(
                sent < 2
                  ? { new: 5, read: 1, done: 0, spam: 0 }
                  : { new: 0, read: 2, done: 6, spam: 1 },
              )
            : ('read' as const),
        from: 'name' in values || isKnown ? person.name : SOMEBODY[language],
        personId: isKnown ? person.id : undefined,
        values,
        place: chance.weighted({ page: 5, email: 4, store: 1 }),
        seconds: Math.round(chance.mostlyLow(20, 60 + questions.length * 40)),
        sentAt: demo.at(-sent),
      };
    });
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
