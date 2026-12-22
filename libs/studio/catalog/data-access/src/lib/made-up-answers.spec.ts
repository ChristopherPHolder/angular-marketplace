import { madeUpAnswers } from './made-up-answers';

describe(madeUpAnswers, () => {
  it('takes one of the choices there are, and leaves out what it can’t know', () => {
    const answers = madeUpAnswers({
      label: 'Lamp',
      attributes: [
        {
          name: 'shade',
          label: 'Shade',
          type: 'single-choice',
          options: ['Paper', 'Glass'],
        },
        { name: 'manual', label: 'Manual', type: 'file' },
      ],
    });

    expect(answers).toEqual({ shade: 'Paper' });
  });
});
