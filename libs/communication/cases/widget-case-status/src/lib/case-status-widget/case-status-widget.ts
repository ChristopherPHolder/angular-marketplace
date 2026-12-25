import { Component, inject } from '@angular/core';
import { CasesStore } from '@marketplace/communication/cases/data-access';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  CaseStatusOptions,
  readCaseStatusOptions,
} from '../case-status-options';
import { CaseStatusView } from '../case-status-view/case-status-view';

/** Somebody’s newest case, and who has to do what. */
@Component({
  selector: 'communication-case-status-widget',
  imports: [CaseStatusView, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="cases"
      [heading]="label ? '' : options.title"
      [isEmpty]="cases.hasValue() && !cases.value().items.length"
      empty="You have no open case"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t load the cases"
      like="card"
    >
      <ng-template>
        <communication-case-status-view [one]="cases.value()!.items[0]" />
      </ng-template>
    </core-widget-frame>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class CaseStatusWidget {
  private readonly widget = injectWidget<CaseStatusOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CasesStore);
  protected readonly options = readCaseStatusOptions(this.widget.options);
  protected readonly cases = this.store.list(() => ({
    sort: '-updatedAt',
    pageSize: 1,
  }));
}
