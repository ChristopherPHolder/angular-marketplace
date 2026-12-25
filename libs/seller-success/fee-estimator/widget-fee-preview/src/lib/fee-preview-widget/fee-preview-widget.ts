import { Component } from '@angular/core';
import { Calculator } from '@marketplace/core/forms/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  FEE_PREVIEW_FIELDS,
  FEE_PREVIEW_OUTCOMES,
  workOutFeePreview,
} from '../fee-preview-numbers';
import {
  FeePreviewOptions,
  readFeePreviewOptions,
} from '../fee-preview-options';

/** What is left after our fee. */
@Component({
  selector: 'seller-success-fee-preview-widget',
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
export class FeePreviewWidget {
  private readonly widget = injectWidget<FeePreviewOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readFeePreviewOptions(this.widget.options);
  protected readonly fields = FEE_PREVIEW_FIELDS;
  protected readonly outcomes = FEE_PREVIEW_OUTCOMES;
  protected readonly workOut = workOutFeePreview;
}
