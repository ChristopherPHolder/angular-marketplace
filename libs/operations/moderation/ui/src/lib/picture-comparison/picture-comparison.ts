import { Component, computed, inject, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { Slider } from '@marketplace/design-system/slider';

type Way = 'beside' | 'over' | 'difference';

/**
 * Two pictures that may be the same: next to each other, one fading into the
 * other, or only what is different. Black everywhere means nothing is.
 */
@Component({
  selector: 'operations-picture-comparison',
  imports: [MediaImage, SegmentedControl, SegmentedOption, Slider, TextPipe],
  templateUrl: './picture-comparison.html',
  styleUrl: './picture-comparison.scss',
})
export class PictureComparison {
  /** Of the listing being checked. */
  readonly mine = input.required<Picture>();
  readonly theirs = input.required<Picture>();
  /** Whose the other one is. */
  readonly theirsLabel = input.required<string>();

  private readonly texts = inject(Texts);

  protected readonly way = signal<string>('beside' satisfies Way);
  /** How much of the other one can be seen, in percent. */
  protected readonly strength = signal(50);
  protected readonly opacity = computed(() =>
    this.way() === 'over' ? this.strength() / 100 : 1,
  );
  protected readonly inPercent = (value: number) =>
    this.texts.number(value / 100, { style: 'percent' });
}
