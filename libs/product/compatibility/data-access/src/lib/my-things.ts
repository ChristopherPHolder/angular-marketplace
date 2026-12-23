import { Service, computed, inject } from '@angular/core';
import { ListingType, MarketStore } from '@marketplace/core/configuration/util';
import { rememberedHere } from '@marketplace/product/basics/data-access';
import { Thing, nameOf, readThings } from './thing';

/** What somebody owns, kept in their browser. The first of a kind is the usual one. */
@Service()
export class MyThings {
  private readonly market = inject(MarketStore);
  private readonly kept = rememberedHere('things', readThings);

  /** What people can own here, by its name in the configuration. */
  readonly kinds = computed(
    (): Readonly<Record<string, ListingType>> =>
      this.market.configuration().things ?? {},
  );
  /** Those of a kind the market doesn't know any more stay, but nobody sees them. */
  readonly all = computed(() =>
    this.kept()
      .filter(({ kind }) => kind in this.kinds())
      .map((thing) => ({
        ...thing,
        name: nameOf(thing, this.kinds()[thing.kind]),
      })),
  );

  /** As it was filled in, without a name made up for it. */
  find(id: string): Thing | undefined {
    return this.kept().find((thing) => thing.id === id);
  }

  /** Changes it, or adds it as the newest. The newest is what they mean next. */
  save(thing: Thing): void {
    this.kept.set(
      this.find(thing.id)
        ? this.kept().map((one) => (one.id === thing.id ? thing : one))
        : [thing, ...this.kept()],
    );
  }

  /** From now on it is the usual one of its kind. */
  prefer(id: string): void {
    const thing = this.find(id);
    if (thing) this.kept.set([thing, ...this.without(id)]);
  }

  drop(id: string): void {
    this.kept.set(this.without(id));
  }

  private without(id: string): readonly Thing[] {
    return this.kept().filter((one) => one.id !== id);
  }
}
