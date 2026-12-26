import { MarketConfiguration } from '@marketplace/core/configuration/util';

/** Where this market wants something to appear, if it decided that. */
export const ruleFor = (
  topic: string,
  { notifications }: Pick<MarketConfiguration, 'notifications'>,
) => notifications.find((rule) => rule.topic === topic);
