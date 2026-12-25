import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Requisition } from '@marketplace/entities/requisition/model';

/** What people look for in a requisition. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-requisition-highlight',
  imports: [Icon, MoneyPipe],
  templateUrl: './requisition-highlight.html',
})
export class RequisitionHighlight {
  readonly requisition = input.required<Requisition>();
}
