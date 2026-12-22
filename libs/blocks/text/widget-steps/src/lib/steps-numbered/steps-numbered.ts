import { Component, input } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StepsOptions } from '../steps-options';

/** Large numbers with a line from one to the next. */
@Component({
  selector: 'blocks-steps-numbered',
  imports: [BlockHeading, TextPipe],
  template: `<blocks-block-heading [heading]="options().title" />
    <ol>
      @for (step of options().steps; track $index) {
        <li>
          <h3>{{ step.title | text }}</h3>
          <p>{{ step.text | text }}</p>
        </li>
      }
    </ol>`,
  styleUrl: './steps-numbered.scss',
})
export class StepsNumbered {
  readonly options = input.required<StepsOptions>();
}
