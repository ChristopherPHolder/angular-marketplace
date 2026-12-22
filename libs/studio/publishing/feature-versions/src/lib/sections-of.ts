import {
  MarketConfiguration,
  Options,
} from '@marketplace/core/configuration/util';

/** What a preview shows: everything but the address, which never changes. */
export const sectionsOf = (
  configuration: MarketConfiguration | undefined,
): Options =>
  Object.fromEntries(
    Object.entries(configuration ?? {}).filter(([name]) => name !== 'market'),
  );
