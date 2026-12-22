import { Service, inject, signal } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { bucketOf } from '@marketplace/toolkit/ids';

/** The normal version first: it is shown to whoever isn't in the experiment. */
export type Variants<Name extends string = string> = readonly [Name, ...Name[]];

/**
 * Which version of something this visitor sees. The same one on every visit and
 * on the server, without keeping a list anywhere.
 */
@Service()
export class Experiments {
  private readonly market = inject(MarketStore);
  private readonly visitor = signal<string | undefined>(undefined);

  /** Reactive when read in a template or `computed()`. */
  variantOf<const Name extends string>(
    experiment: string,
    variants: Variants<Name>,
  ): Name {
    const chosen = this.market.configuration().experiments[experiment];
    const forced = variants.find((variant) => variant === chosen);
    if (forced) return forced;
    const visitor = this.visitor();
    if (visitor === undefined) return variants[0];
    // With its name, or the same people would be the test group every time.
    return variants[mix(`${experiment}:${visitor}`) % variants.length];
  }

  /** Called by `provideExperiments()`. */
  useVisitor(id: string | undefined): void {
    this.visitor.set(id);
  }
}

/**
 * `bucketOf()` alone gives ids with the same ending related numbers, so somebody's
 * group in one experiment would say something about their group in the next.
 */
function mix(text: string): number {
  let hash = bucketOf(text, 2 ** 32);
  hash = Math.imul(hash ^ (hash >>> 16), 0x85ebca6b);
  hash = Math.imul(hash ^ (hash >>> 13), 0xc2b2ae35);
  return (hash ^ (hash >>> 16)) >>> 0;
}
