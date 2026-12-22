import { askedQuestions, cleanQuestions } from '@marketplace/core/forms/util';
import { Chance } from './chance';
import { MADE_UP_FORMS, answersTo, formAbout } from './form-about';

const forms = Array.from({ length: MADE_UP_FORMS }, (_, number) =>
  formAbout('es', number),
);

describe(formAbout, () => {
  it('asks nothing that has to be repaired', () => {
    for (const { questions } of forms)
      expect(cleanQuestions(questions)).toEqual(questions);
  });
});

describe(answersTo, () => {
  const person = { name: 'Ada Field', email: 'ada@mail.invalid' };

  it('only answers what was asked', () => {
    const chance = new Chance('answers');
    for (const { questions } of [...forms, ...forms, ...forms]) {
      const answers = answersTo(questions, 'en', chance, person);

      const asked = askedQuestions(questions, answers).map(({ name }) => name);
      expect(
        Object.keys(answers).filter((name) => !asked.includes(name)),
      ).toEqual([]);
    }
  });

  it('says who it is', () => {
    expect(
      answersTo(forms[4].questions, 'en', new Chance('x'), person),
    ).toMatchObject(person);
  });
});
