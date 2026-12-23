import { Service, computed, inject, signal } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { groupOf } from './group-of';
import { versionFor, withTests } from './market-tests';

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
    return variants[groupOf(`${experiment}:${visitor}`, variants.length)];
  }

  /** The tests this visitor takes part in, and what they see there. */
  readonly takesPart = computed((): Readonly<Record<string, string>> => {
    const tests = this.market.configuration().tests ?? [];
    return Object.fromEntries(
      tests.flatMap((test) => {
        const version = versionFor(test, this.visitor());
        return version ? [[test.name, version.name]] : [];
      }),
    );
  });

  /** Called by `provideExperiments()`. */
  useVisitor(id: string | undefined): void {
    this.visitor.set(id);
    this.market.adaptWith((configuration) => withTests(configuration, id));
  }
}
