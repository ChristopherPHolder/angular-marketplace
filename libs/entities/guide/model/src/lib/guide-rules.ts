import type { Guide, GuideSection } from './guide';

const WORDS_PER_MINUTE = 200;

/** For whoever writes one and doesn't want to guess. */
export function minutesToRead(sections: readonly GuideSection[]): number {
  const words = sections.flatMap(({ heading, text }) =>
    `${heading} ${text}`.split(/\s+/).filter(Boolean),
  );
  return Math.max(1, Math.round(words.length / WORDS_PER_MINUTE));
}

/** An event people can still go to. */
export function isGuideUpcoming(
  { kind, startsAt }: Guide,
  now = new Date(),
): boolean {
  return (
    kind === 'event' &&
    startsAt !== undefined &&
    Date.parse(startsAt) > now.getTime()
  );
}
