import { applicationOf, applicationSteps } from './application-steps';

const questions = [
  {
    id: 'email',
    question: 'Do you write a lot?',
    kind: 'yes-no',
    required: true,
  },
  { id: 'years', question: 'How many years?', kind: 'number', required: false },
] as const;

describe(applicationSteps, () => {
  it('asks what only this job asks, and never mixes it up with the rest', () => {
    const [person, job] = applicationSteps({ questions });

    expect(person.schema.fields.map(({ name }) => name)).toContain('email');
    expect(
      job.schema.fields.find(({ label }) => label === 'Do you write a lot?'),
    ).toMatchObject({
      name: 'question-email',
      type: 'choice',
      required: true,
    });
  });
});

describe(applicationOf, () => {
  it('sends what somebody answered, and nothing they left out', () => {
    const draft = applicationOf(
      { id: 'demo:1', questions },
      {
        name: ' Juno Hale ',
        email: 'juno@mail.invalid',
        phone: '',
        'question-email': 'No',
        'question-years': null,
      },
    );

    expect(draft).toEqual({
      jobId: 'demo:1',
      name: 'Juno Hale',
      email: 'juno@mail.invalid',
      answers: [{ question: 'Do you write a lot?', answer: 'No' }],
      source: 'site',
      mayKeep: false,
    });
  });

  it('writes a number down as somebody typed it, also a zero', () => {
    const { answers } = applicationOf(
      { id: 'demo:1', questions },
      { 'question-years': 0 },
    );

    expect(answers).toEqual([{ question: 'How many years?', answer: '0' }]);
  });
});
