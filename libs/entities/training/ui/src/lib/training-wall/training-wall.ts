import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Training } from '@marketplace/entities/training/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { TrainingTitlePipe } from '../training-title-pipe';

/** The trainings by their picture, large enough to recognise. */
@Component({
  selector: 'entity-training-wall',
  imports: [MarketLink, NumberPipe, TextPipe, TrainingTitlePipe],
  templateUrl: './training-wall.html',
  styleUrl: './training-wall.scss',
})
export class TrainingWall {
  readonly trainings = input.required<readonly Training[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.trainings().filter((one) => one.picture),
  );
  protected readonly without = computed(
    () => this.trainings().length - this.pictured().length,
  );
}
