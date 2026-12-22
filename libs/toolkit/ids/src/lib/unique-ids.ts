import { Service } from '@angular/core';

/**
 * Ids that connect elements on one page, such as a field and its label.
 * Counts per app and not per module: a server handles many requests with the
 * same modules, and each of them has to start at 0 to give the same page.
 */
@Service()
export class UniqueIds {
  private readonly last = new Map<string, number>();

  /** `next('ds-menu')` gives `ds-menu-0`, then `ds-menu-1`. */
  next(prefix: string): string {
    const number = this.last.get(prefix) ?? 0;
    this.last.set(prefix, number + 1);
    return `${prefix}-${number}`;
  }
}
