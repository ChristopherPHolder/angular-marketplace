import { Component } from '@angular/core';
import { Score } from '@marketplace/core/charts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { SCORE } from '../score-options';

/** A score, and what it is made of. All parts weigh the same. */
@Component({
  selector: 'blocks-score-widget',
  imports: [Score, TextPipe, WidgetFrame],
  template: `<core-widget-frame [heading]="label ? '' : options.title"
    ><ng-template>
      <core-score
        [label]="options.title | text"
        [score]="score"
        [verdict]="verdict"
        [parts]="options.parts" /></ng-template
  ></core-widget-frame>`,
})
export class ScoreWidget {
  private readonly widget = injectWidget();
  protected readonly label = this.widget.label;
  protected readonly options = SCORE.read(this.widget.options);
  protected readonly score = averageOf(
    this.options.parts.map(({ share }) => share),
  );
  protected readonly verdict =
    this.score >= 75
      ? this.options.good
      : this.score >= 50
        ? this.options.fair
        : this.options.low;
}

const averageOf = (numbers: readonly number[]): number =>
  Math.round(
    numbers.reduce((sum, one) => sum + one, 0) / (numbers.length || 1),
  );
