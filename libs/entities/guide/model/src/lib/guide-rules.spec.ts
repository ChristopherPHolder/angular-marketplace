import type { Guide } from './guide';
import {
  canGuideBecome,
  isGuideOpen,
  isGuideUpcoming,
  minutesToRead,
  nextGuideStatuses,
} from './guide-rules';

const guide: Guide = {
  id: 'demo:1',
  status: 'draft',
  title: 'What to check before you buy',
  summary: 'Ten minutes that save you a lot of trouble.',
  sections: [
    {
      heading: 'Before you start',
      text: 'Take your time and write down what matters to you.',
    },
  ],
  topic: 'Buying',
  kind: 'article',
  authorName: 'Noor Vale',
  minutes: 2,
  views: 30,
};
const create = (changes: Partial<Guide> = {}): Guide => ({
  ...guide,
  ...changes,
});

describe('the rules of a guide', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextGuideStatuses(one)).toEqual(['published']);
    expect(canGuideBecome(one, 'published')).toBe(true);
    expect(canGuideBecome(one, 'archived')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isGuideOpen(create({ status: 'draft' }))).toBe(true);
    expect(isGuideOpen(create({ status: 'published' }))).toBe(false);
  });

  it('takes a minute for two hundred words', () => {
    const section = { heading: 'Start', text: 'word '.repeat(399) };

    expect(minutesToRead([section])).toBe(2);
    expect(minutesToRead([])).toBe(1);
  });

  it('is upcoming until it starts', () => {
    const event = create({ kind: 'event', startsAt: '2026-03-09T12:00:00Z' });

    expect(isGuideUpcoming(event, new Date('2026-03-08T12:00:00Z'))).toBe(true);
    expect(isGuideUpcoming(event, new Date('2026-03-10T12:00:00Z'))).toBe(
      false,
    );
  });
});
