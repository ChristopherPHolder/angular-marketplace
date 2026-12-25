import { Component } from '@angular/core';
import { Calculator } from '@marketplace/core/forms/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  WHAT_IT_SAVES_FIELDS,
  WHAT_IT_SAVES_OUTCOMES,
  workOutWhatItSaves,
} from '../what-it-saves-numbers';
import {
  WhatItSavesOptions,
  readWhatItSavesOptions,
} from '../what-it-saves-options';

/** What using less energy is worth in a year. */
@Component({
  selector: 'product-what-it-saves-widget',
  imports: [Calculator, WidgetFrame],
  template: `
    <core-widget-frame [heading]="label ? '' : options.title">
      <ng-template>
        <core-calculator
          [fields]="fields"
          [start]="options"
          [workOut]="workOut"
          [outcomes]="outcomes"
        />
      </ng-template>
    </core-widget-frame>
  `,
})
export class WhatItSavesWidget {
  private readonly widget = injectWidget<WhatItSavesOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readWhatItSavesOptions(this.widget.options);
  protected readonly fields = WHAT_IT_SAVES_FIELDS;
  protected readonly outcomes = WHAT_IT_SAVES_OUTCOMES;
  protected readonly workOut = workOutWhatItSaves;
}
