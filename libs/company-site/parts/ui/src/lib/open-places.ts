import { Service, inject } from '@angular/core';
import { Modules } from '@marketplace/core/modules/util';

/** Something that leads to a page of the market or to another site. */
export interface Place {
  readonly path?: string;
}

/**
 * Knows which addresses lead somewhere in this market. Every address starts with
 * its area and domain, and other sites are always there.
 */
@Service()
export class OpenPlaces {
  private readonly modules = inject(Modules);

  /** Without what leads to a part of the app the market switched off. */
  among<T extends Place>(places: readonly T[]): readonly T[] {
    return places.filter(({ path }) => !path || this.isOpen(path));
  }

  private isOpen(path: string): boolean {
    if (/^https?:/i.test(path)) return true;
    const [area, domain] = path.split(/[/?#]/);
    return !domain || this.modules.isOn(`${area}/${domain}`);
  }
}
