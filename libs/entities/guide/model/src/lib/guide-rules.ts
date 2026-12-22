import type { Guide, GuideSection } from './guide';
import type { GuideStatus } from './guide-options';

/** What to call one, in a list or a page title. */
export function guideTitle(guide: Guide): string {
  return guide.title;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<GuideStatus, readonly GuideStatus[]>> = {
  draft: ['published'],
  published: ['archived'],
  archived: ['published'],
};

const OPEN: readonly GuideStatus[] = ['draft'];

export function nextGuideStatuses({
  status,
}: Pick<Guide, 'status'>): readonly GuideStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canGuideBecome(
  { status }: Pick<Guide, 'status'>,
  next: GuideStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isGuideOpen({ status }: Pick<Guide, 'status'>): boolean {
  return OPEN.includes(status);
}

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
