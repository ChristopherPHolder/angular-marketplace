import { SettingDocument } from '@marketplace/core/configuration/util';

/** What a market can choose about this widget. What is in it, operators pick. */
export interface PickedOptions {
  readonly count: number;
}

export function readPickedOptions(
  options: Partial<PickedOptions> = {},
): PickedOptions {
  return { count: Math.min(24, Math.max(1, Number(options.count ?? 6))) };
}

/** The `content:picks` somebody gets from their group, or for themselves. */
export interface Picks {
  readonly heading: string;
  readonly listings: readonly string[];
}

export function readPicks({ heading, listings }: SettingDocument): Picks {
  return {
    heading: typeof heading === 'string' ? heading : 'Picked for you',
    listings: Array.isArray(listings)
      ? listings.filter((id): id is string => typeof id === 'string')
      : [],
  };
}
