import { Component } from '@angular/core';
import { injectWidget } from '@marketplace/core/widgets/util';
import { StepsNumbered } from '../steps-numbered/steps-numbered';
import { StepsOptions, readStepsOptions } from '../steps-options';
import { StepsWithImages } from '../steps-with-images/steps-with-images';

/** How something works, one step after the other. */
@Component({
  selector: 'blocks-steps-widget',
  imports: [StepsNumbered, StepsWithImages],
  template: `@switch (design) {
    @case ('with-images') {
      <blocks-steps-with-images [options]="options" />
    }
    @default {
      <blocks-steps-numbered [options]="options" />
    }
  }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
})
export class StepsWidget {
  private readonly widget = injectWidget<StepsOptions>();
  protected readonly design = this.widget.design ?? 'numbered';
  protected readonly options = readStepsOptions(this.widget.options);
}
