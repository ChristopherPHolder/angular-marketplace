import { Component, computed, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { FeatureFinderAnswers } from '../feature-finder-answers';
import {
  FeatureFinderOptions,
  readFeatureFinderOptions,
} from '../feature-finder-options';
import { FeatureFinderView } from '../feature-finder-view/feature-finder-view';

/** Three questions that end in the part to look at first. */
@Component({
  selector: 'company-site-feature-finder-widget',
  imports: [FeatureFinderView, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    <company-site-feature-finder-view
      [options]="options"
      [answers]="answers()"
      [advice]="advice()"
      (answered)="answers.set($event)"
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
export class FeatureFinderWidget {
  private readonly widget = injectWidget<FeatureFinderOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readFeatureFinderOptions(this.widget.options);
  protected readonly answers = signal<FeatureFinderAnswers>([]);
  /** Each answer counts the same: many large ones lead to the last advice. */
  protected readonly advice = computed(() => {
    const { questions, advice } = this.options;
    const answers = this.answers();
    if (answers.filter(Boolean).length < questions.length) return undefined;
    const shares = questions.map((question, index) => {
      const at = question.answers.indexOf(answers[index]);
      return at / Math.max(1, question.answers.length - 1);
    });
    const share = shares.reduce((sum, one) => sum + one, 0) / shares.length;
    return advice[Math.round(share * (advice.length - 1))];
  });
}
