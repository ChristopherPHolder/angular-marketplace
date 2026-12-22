import { Pipe, PipeTransform } from '@angular/core';

/** `/search` → `search`, for `coreMarketLink`. Nothing for other websites. */
@Pipe({ name: 'coreInMarket' })
export class InMarketPipe implements PipeTransform {
  transform(link: string): string | undefined {
    return /^\/(?!\/)/.test(link) ? link.slice(1) : undefined;
  }
}
