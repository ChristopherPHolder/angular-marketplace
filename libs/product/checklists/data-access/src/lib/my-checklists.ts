import { Service, computed } from '@angular/core';
import { rememberedHere } from '@marketplace/product/basics/data-access';
import { Checklist, Task, mergeTasks, readChecklists } from './checklist';

/** What somebody prepares before they buy, kept in their browser. */
@Service()
export class MyChecklists {
  private readonly kept = rememberedHere('checklists', readChecklists);

  /** The one started last comes first. */
  readonly all = computed(() => this.kept());

  /** What to do for a listing: what its seller asks, and what somebody added. */
  tasksFor(listingId: string, asked: readonly string[]): readonly Task[] {
    return mergeTasks(asked, this.find(listingId)?.tasks ?? []);
  }

  /** The first change is what makes it somebody's list. */
  keep(checklist: Checklist): void {
    const others = this.kept().filter(
      ({ listingId }) => listingId !== checklist.listingId,
    );
    const isNew = others.length === this.kept().length;
    this.kept.set(
      isNew
        ? [checklist, ...others]
        : this.kept().map((one) =>
            one.listingId === checklist.listingId ? checklist : one,
          ),
    );
  }

  drop(listingId: string): void {
    this.kept.set(this.kept().filter((one) => one.listingId !== listingId));
  }

  private find(listingId: string): Checklist | undefined {
    return this.kept().find((one) => one.listingId === listingId);
  }
}
