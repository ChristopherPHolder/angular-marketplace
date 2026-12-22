import { Component, computed, inject, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Scale } from '@marketplace/design-system/scale';
import {
  ConditionSummaryLevel,
  ConditionSummaryOptions,
} from '../condition-summary-options';
import { ConditionSummaryStanding } from '../condition-summary-standing';

/** The whole scale, with this one marked on it. */
@Component({
  selector: 'listing-condition-summary-steps',
  imports: [Scale, TextPipe],
  template: `<ds-scale
      [label]="options().title | text"
      [levels]="names()"
      [current]="standing().level"
    />
    <p class="text">{{ standing().text | text }}</p>`,
  styles: `
    .text {
      max-inline-size: 60ch;
      margin: calc(var(--space) * 3) 0 0;
      color: var(--color-text-muted);
    }
  `,
})
export class ConditionSummarySteps {
  readonly options = input.required<ConditionSummaryOptions>();
  readonly standing = input.required<ConditionSummaryStanding>();
  readonly levels = input.required<readonly ConditionSummaryLevel[]>();

  private readonly texts = inject(Texts);
  protected readonly names = computed(() =>
    this.levels().map(({ name }) => this.texts.text(name)),
  );
}
