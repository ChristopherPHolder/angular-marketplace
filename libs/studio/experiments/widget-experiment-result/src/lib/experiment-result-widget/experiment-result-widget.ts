import { Component, computed } from '@angular/core';
import { Score } from '@marketplace/core/charts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  ExperimentResultOptions,
  readExperimentResultOptions,
} from '../experiment-result-options';

/** Which version of a page does better. */
@Component({
  selector: 'studio-experiment-result-widget',
  imports: [Score, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    <core-score
      [label]="options.title | text"
      [score]="score()"
      [verdict]="verdict()"
      [parts]="options.parts"
    />`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
})
export class ExperimentResultWidget {
  private readonly widget = injectWidget<ExperimentResultOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readExperimentResultOptions(this.widget.options);
  protected readonly score = computed(() => {
    const parts = this.options.parts;
    return Math.round(
      parts.reduce((sum, { share }) => sum + share, 0) / (parts.length || 1),
    );
  });
  protected readonly verdict = computed(() =>
    this.score() >= 75
      ? 'A very good match'
      : this.score() >= 50
        ? 'A fair match'
        : 'Not a good match',
  );
}
