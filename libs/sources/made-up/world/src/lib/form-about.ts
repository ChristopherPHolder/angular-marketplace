import type { FormQuestion, FormValues } from '@marketplace/core/forms/util';
import { askedQuestions } from '@marketplace/core/forms/util';
import type { Chance } from './chance';
import {
  FORM_WORDS,
  FormWords,
  QuestionWords,
  SAID_IN_FORMS,
} from './form-words';
import type { Language } from './languages';
import { say } from './say';

/** A form somebody at the shop made. */
export interface MadeUpForm {
  readonly kind: FormWords['kind'];
  readonly name: string;
  readonly intro?: string;
  readonly questions: readonly FormQuestion[];
  readonly button: string;
  readonly thanks: string;
  readonly answers: number;
}

export const MADE_UP_FORMS = FORM_WORDS.length;

export function formAbout(language: Language, number: number): MadeUpForm {
  const { kind, name, intro, questions, button, thanks, answers } =
    FORM_WORDS[number];
  return {
    kind,
    answers,
    name: say(name, language),
    intro: intro && say(intro, language),
    button: say(button, language),
    thanks: say(thanks, language),
    questions: questions.map((question) => questionIn(language, question)),
  };
}

function questionIn(
  language: Language,
  { name, type, label, options, ends, page, help, settings }: QuestionWords,
): FormQuestion {
  return {
    name,
    type,
    label: say(label, language),
    ...(options && {
      options: options.map(([value, said]) => ({
        value,
        label: say(said, language),
      })),
    }),
    ...(ends && {
      ends: [say(ends[0], language), say(ends[1], language)] as const,
    }),
    ...(page && { page: say(page, language) }),
    ...(help && { help: say(help, language) }),
    ...settings,
  };
}

/** Somebody with a name. */
interface Person {
  readonly name: string;
  readonly email: string;
}

/** What one person says. Whoever is content is so in all of their answers. */
export function answersTo(
  questions: readonly FormQuestion[],
  language: Language,
  chance: Chance,
  person: Person,
): FormValues {
  const isHappy = chance.happens(0.72);
  const answers: Record<string, unknown> = {};
  for (const question of questions) {
    // What isn't asked has no answer, and what comes later knows what was said before.
    if (!askedQuestions(questions, answers as FormValues).includes(question))
      continue;
    if (!question.required && chance.happens(0.25)) continue;
    answers[question.name] = answerTo(question, {
      language,
      chance,
      person,
      isHappy,
    });
  }
  return answers as FormValues;
}

interface Mood {
  readonly language: Language;
  readonly chance: Chance;
  readonly person: Person;
  readonly isHappy: boolean;
}

function answerTo(
  { name, type, options = [], min = 0, max = 10 }: FormQuestion,
  { language, chance, person, isHappy }: Mood,
): unknown {
  const values = options.map(({ value }) => value);
  const [low, high] = [Number(min), Number(max)];
  switch (type) {
    case 'text':
      return name === 'name'
        ? person.name
        : `H-${chance.between(10_001, 10_120)}`;
    case 'email':
      return person.email;
    case 'phone':
      return `+447700900${chance.between(100, 199)}`;
    case 'scale': {
      const middle = low + (high - low) * 0.65;
      return isHappy
        ? chance.between(Math.ceil(middle), high)
        : chance.between(low, Math.floor(middle));
    }
    case 'number':
      return Math.round(chance.mostlyLow(low, high / 2));
    case 'yes-no':
      return chance.happens(isHappy ? 0.85 : 0.4);
    case 'choice':
      return isHappy
        ? values[
            Math.min(
              values.length - 1,
              Math.floor(chance.mostlyLow(0, values.length)),
            )
          ]
        : chance.pick(values);
    case 'choices':
      return chance.some(values, chance.between(1, isHappy ? 3 : 1));
    case 'ranking':
      return values
        .map((value) => ({ value, place: chance.next() }))
        .sort((a, b) => a.place - b.place)
        .map(({ value }) => value);
    case 'date':
      return `2026-0${chance.between(4, 9)}-01`;
    default:
      return say(
        chance.pick(
          SAID_IN_FORMS[
            name === 'missing'
              ? 'bad'
              : isHappy && chance.happens(0.5)
                ? 'good'
                : 'any'
          ],
        ),
        language,
      );
  }
}
