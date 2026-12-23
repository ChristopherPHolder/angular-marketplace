import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Reward } from './reward';

/** From the start, unless asked otherwise. */
export const STANDARD_REWARD_SORT = 'points';

/** The words one is found by. */
export function rewardWords(reward: Reward): string {
  return [reward.title, reward.description].filter(Boolean).join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectRewards(
  rewards: readonly Reward[],
  {
    text = '',
    sort = STANDARD_REWARD_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Reward> {
  const { items, total } = searchWithin(
    rewards,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: rewardWords, values: (reward) => ({ ...reward }), pageSize },
  );
  return { items, total, page, pageSize };
}
