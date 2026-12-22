import { Answers } from './answers';

describe(Answers, () => {
  it('reads texts without the spaces around them', () => {
    const answers = new Answers({ title: '  Oak table ', price: '40' });

    expect(answers.text('title')).toBe('Oak table');
    expect(answers.text('nobody asked')).toBe('');
    expect(answers.money('price', 'EUR')).toEqual({
      amount: 40,
      currency: 'EUR',
    });
  });

  it('takes a list apart at its commas', () => {
    const answers = new Answers({ tags: 'oak, , round ' });

    expect(answers.list('tags')).toEqual(['oak', 'round']);
  });

  it('has a choice even when nobody chose', () => {
    const answers = new Answers({ size: 'large', colour: '' });

    expect(answers.choice<'small' | 'large'>('size', 'small')).toBe('large');
    expect(answers.choice('colour', 'red')).toBe('red');
    expect(answers.has('colour')).toBe(false);
  });

  it('takes the day somebody chose, or today', () => {
    vi.useFakeTimers({ now: new Date('2026-03-04T10:00:00Z') });
    onTestFinished(() => void vi.useRealTimers());
    const answers = new Answers({ from: '2026-04-01' });

    expect(answers.day('from')).toBe('2026-04-01');
    expect(answers.day('to')).toBe('2026-03-04');
  });
});
