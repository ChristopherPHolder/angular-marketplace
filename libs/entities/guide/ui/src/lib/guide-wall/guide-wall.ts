import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Guide } from '@marketplace/entities/guide/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { GuideTitlePipe } from '../guide-title-pipe';

/** The guides by their cover picture, large enough to recognise. */
@Component({
  selector: 'entity-guide-wall',
  imports: [GuideTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './guide-wall.html',
  styleUrl: './guide-wall.scss',
})
export class GuideWall {
  readonly guides = input.required<readonly Guide[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.guides().filter((one) => one.cover),
  );
  protected readonly without = computed(
    () => this.guides().length - this.pictured().length,
  );
}
