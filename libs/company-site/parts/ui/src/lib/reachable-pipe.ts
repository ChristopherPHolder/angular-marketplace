import { Pipe, PipeTransform, inject } from '@angular/core';
import { Modules } from '@marketplace/core/modules/util';

/**
 * Leaves out what leads to a part of the app this market switched off:
 * `@for (way of ways | reachable; track way.path)`. Every address starts with
 * its area and domain, and other sites are always there.
 */
@Pipe({ name: 'reachable', pure: false })
export class ReachablePipe implements PipeTransform {
  private readonly modules = inject(Modules);

  transform<T extends { readonly path?: string }>(
    places: readonly T[],
  ): readonly T[] {
    return places.filter(({ path }) => !path || this.isOpen(path));
  }

  private isOpen(path: string): boolean {
    if (/^https?:/i.test(path)) return true;
    const [area, domain] = path.split(/[/?#]/);
    return !domain || this.modules.isOn(`${area}/${domain}`);
  }
}
