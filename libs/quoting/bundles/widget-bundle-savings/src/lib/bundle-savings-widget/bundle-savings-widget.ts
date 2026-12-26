import { Component } from '@angular/core';
import { Calculator } from '@marketplace/core/forms/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  BUNDLE_SAVINGS_FIELDS,
  BUNDLE_SAVINGS_OUTCOMES,
  workOutBundleSavings,
} from '../bundle-savings-numbers';
import {
  BundleSavingsOptions,
  readBundleSavingsOptions,
} from '../bundle-savings-options';

/** What buying together saves. */
@Component({
  selector: 'quoting-bundle-savings-widget',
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
export class BundleSavingsWidget {
  private readonly widget = injectWidget<BundleSavingsOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readBundleSavingsOptions(this.widget.options);
  protected readonly fields = BUNDLE_SAVINGS_FIELDS;
  protected readonly outcomes = BUNDLE_SAVINGS_OUTCOMES;
  protected readonly workOut = workOutBundleSavings;
}
