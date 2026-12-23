import { assistantReply } from './assistant-answer';

const TAUGHT = [
  {
    question: 'When does my parcel arrive?',
    answer: 'Look under your orders.',
  },
  { question: 'How do I return a parcel?', answer: 'Start a return there.' },
];

describe(assistantReply, () => {
  it('gives the answer closest to the question', () => {
    expect(assistantReply('how can I return this parcel', TAUGHT).answer).toBe(
      'Start a return there.',
    );
  });

  it('leaves it to a person when it isn’t sure enough', () => {
    expect(assistantReply('Can I pay in cash?', TAUGHT)).toEqual({
      answer: undefined,
      confidence: 0,
    });
  });

  it('says nothing when it was taught nothing', () => {
    expect(assistantReply('Hello there', []).answer).toBeUndefined();
  });
});
