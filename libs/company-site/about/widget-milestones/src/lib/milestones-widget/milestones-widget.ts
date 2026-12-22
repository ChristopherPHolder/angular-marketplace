import { Component } from '@angular/core';
import { Part } from '@marketplace/company-site/parts/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { MilestonesChronicle } from '../milestones-chronicle/milestones-chronicle';
import {
  MilestonesOptions,
  readMilestonesOptions,
} from '../milestones-options';
import { MilestonesRuler } from '../milestones-ruler/milestones-ruler';

/** What happened to the company, also what went wrong. */
@Component({
  selector: 'company-site-milestones-widget',
  imports: [MilestonesChronicle, MilestonesRuler, Part],
  template: `<company-site-part [heading]="heading">
    @switch (design) {
      @case ('chronicle') {
        <company-site-milestones-chronicle [milestones]="options.milestones" />
      }
      @default {
        <company-site-milestones-ruler [milestones]="options.milestones" />
      }
    }
  </company-site-part>`,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class MilestonesWidget {
  private readonly widget = injectWidget<MilestonesOptions>();

  protected readonly design = this.widget.design ?? 'ruler';
  protected readonly options = readMilestonesOptions(this.widget.options);
  protected readonly heading = this.widget.label ? '' : this.options.heading;
}
