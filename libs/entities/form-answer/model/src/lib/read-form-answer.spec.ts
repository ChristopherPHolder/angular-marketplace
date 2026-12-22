import { readFormAnswer } from './read-form-answer';
import { formAnswerWords, selectFormAnswers } from './select-form-answers';
import type { FormAnswer } from './form-answer';

const formAnswer: FormAnswer = {
  id: 'demo:1',
  status: 'new',
  formId: 'demo:1',
  formName: 'Somebody',
  from: 'Ada Field',
  values: { how: 7, why: 'Quick and friendly' },
  place: 'page',
  seconds: 20,
  sentAt: '2026-03-09T12:00:00Z',
};

describe(readFormAnswer, () => {
  it('reads what we send, and nothing else', () => {
    expect(readFormAnswer({ ...formAnswer, surprise: true })).toEqual(
      formAnswer,
    );
  });

  it('refuses it without formId', () => {
    expect(
      readFormAnswer({ ...formAnswer, formId: undefined }),
    ).toBeUndefined();
    expect(
      readFormAnswer({ ...formAnswer, status: 'made-up' }),
    ).toBeUndefined();
    expect(readFormAnswer('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readFormAnswer({ ...formAnswer, note: Symbol() })).toEqual(
      formAnswer,
    );
  });
});

describe(selectFormAnswers, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...formAnswer, id: `demo:${id}` }));
    const all = [formAnswer, ...others];

    expect(formAnswerWords(formAnswer)).toContain('Somebody');
    expect(
      selectFormAnswers(all, { text: 'somebody', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectFormAnswers(all, { filters: { id: 'demo:3' } }).items).toEqual(
      [others[1]],
    );
    expect(selectFormAnswers(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
