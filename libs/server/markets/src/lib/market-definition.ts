import { ConfigurationLayer } from '@marketplace/core/configuration/util';
import { SourceRoutes } from '@marketplace/core/sources/util';

/** One market: a preset, what makes it different, and where its data comes from. */
export interface MarketDefinition {
  /** For the list of demo markets, in the market's own language. */
  readonly description: string;
  readonly preset: Preset;
  readonly configuration: ConfigurationLayer & {
    readonly market: string;
    readonly name: string;
  };
  /** By kind. Whatever isn't named comes from `demo`. Never sent to a browser. */
  readonly sources?: SourceRoutes;
  /** Somebody is still setting it up: only its staff sees it until they open it. */
  readonly startsClosed?: boolean;
}

/** A look and feel to start from. Any market can use any of them. */
export interface Preset {
  /** As in the plan. */
  readonly name: string;
  /** What it is good for, in a few words. */
  readonly about: string;
  readonly configuration: ConfigurationLayer;
}
