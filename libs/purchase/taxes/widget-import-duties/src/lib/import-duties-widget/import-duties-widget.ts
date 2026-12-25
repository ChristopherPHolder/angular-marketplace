import { Component } from '@angular/core';
import { Calculator } from '@marketplace/core/forms/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  IMPORT_DUTIES_FIELDS,
  IMPORT_DUTIES_OUTCOMES,
  workOutImportDuties,
} from '../import-duties-numbers';
import {
  ImportDutiesOptions,
  readImportDutiesOptions,
} from '../import-duties-options';

/** What comes on top when something crosses a border. */
@Component({
  selector: 'purchase-import-duties-widget',
  imports: [Calculator, WidgetFrame],
  template: `
    <core-widget-frame [heading]="label ? '' : options.title">
      <ng-template>
        <core-calculator
          [fields]="fields"
          [start]="options"
          [workOut]="workOut"
          [outcomes]="outcomes"
          hint="Rates differ by country and by what it is. This is what to expect, not the bill."
        />
      </ng-template>
    </core-widget-frame>
  `,
})
export class ImportDutiesWidget {
  private readonly widget = injectWidget<ImportDutiesOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readImportDutiesOptions(this.widget.options);
  protected readonly fields = IMPORT_DUTIES_FIELDS;
  protected readonly outcomes = IMPORT_DUTIES_OUTCOMES;
  protected readonly workOut = workOutImportDuties;
}
