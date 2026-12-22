import { cleanBlocks } from '@marketplace/core/editor/util';
import { MADE_UP_MESSAGES, messageAbout } from './message-about';

describe(messageAbout, () => {
  const all = Array.from({ length: MADE_UP_MESSAGES }, (_, number) =>
    messageAbout('de', number),
  );

  it('makes blocks nobody has to repair', () => {
    for (const { blocks } of all) expect(cleanBlocks(blocks)).toEqual(blocks);
  });

  it('has one message for each occasion and way to send it', () => {
    const keys = all.map(({ topic, channel }) => `${topic} ${channel}`);

    expect(new Set(keys).size).toBe(keys.length);
  });

  it('keeps what fits on a phone short', () => {
    for (const { channel, blocks } of all.filter(
      (one) => one.channel !== 'email',
    )) {
      expect(blocks, channel).toHaveLength(1);
      expect(JSON.stringify(blocks).length).toBeLessThan(260);
    }
  });
});
