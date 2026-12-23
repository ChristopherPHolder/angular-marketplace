import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { LiveShow } from '@marketplace/entities/live-show/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { LiveShowTitlePipe } from '../live-show-title-pipe';

/** The live shows by their cover, large enough to recognise. */
@Component({
  selector: 'entity-live-show-wall',
  imports: [LiveShowTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './live-show-wall.html',
  styleUrl: './live-show-wall.scss',
})
export class LiveShowWall {
  readonly liveShows = input.required<readonly LiveShow[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.liveShows().filter((one) => one.cover),
  );
  protected readonly without = computed(
    () => this.liveShows().length - this.pictured().length,
  );
}
