import { Component, input } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StepsOptions } from '../steps-options';

/** A picture for each step, once on the left and once on the right. */
@Component({
  selector: 'blocks-steps-with-images',
  imports: [BlockHeading, TextPipe],
  templateUrl: './steps-with-images.html',
  styleUrl: './steps-with-images.scss',
})
export class StepsWithImages {
  readonly options = input.required<StepsOptions>();
}
