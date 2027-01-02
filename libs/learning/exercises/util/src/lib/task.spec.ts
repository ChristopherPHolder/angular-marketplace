import { shuffled } from './shuffled';
import { isChosen, isTyped } from './task';

describe(isTyped, () => {
  const question = 'How much is a half and a quarter?';

  it.each([
    ['0.75', true],
    [' 0,75 ', true],
    ['3/4', true],
    ['0.7', false],
    ['', false],
  ])('takes %j: %j', (text, isRight) => {
    const task = { kind: 'type', question, answers: ['0,75', '3/4'] } as const;
    expect(isTyped(task, text)).toBe(isRight);
  });

  it('doesn’t care about capitals, spaces and the dot at the end', () => {
    const answers = ['Die Eiche'];
    expect(isTyped({ kind: 'type', question, answers }, 'die  eiche.')).toBe(
      true,
    );
  });
});

describe(isChosen, () => {
  it('needs all that are right, and no others', () => {
    const task = {
      kind: 'choose',
      question: 'Which ones are trees?',
      options: ['Oak', 'Fern', 'Birch'],
      right: ['Oak', 'Birch'],
    } as const;

    expect(isChosen(task, ['Birch', 'Oak'])).toBe(true);
    expect(isChosen(task, ['Oak'])).toBe(false);
    expect(isChosen(task, ['Oak', 'Birch', 'Fern'])).toBe(false);
  });
});

describe(shuffled, () => {
  it('mixes the same way for the same seed, and never leaves things as they were', () => {
    const items = ['a', 'b', 'c'];
    for (const seed of ['1', '2', '3', '4', '5', '6', '7', '8']) {
      const mixed = shuffled(items, seed);
      expect(shuffled(items, seed)).toEqual(mixed);
      expect(mixed).not.toEqual(items);
      expect([...mixed].sort()).toEqual(items);
    }
  });
});
