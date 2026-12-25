import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { LiveShow } from '@marketplace/entities/live-show/model';
import { LiveShowRepository } from './live-show-repository';

/** Loads live shows for a page, and follows what is asked for. */
@Service()
export class LiveShowLoader extends KindLoader<LiveShow> {
  protected readonly repository = inject(LiveShowRepository);
}
