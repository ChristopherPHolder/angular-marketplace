import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Requisition } from '@marketplace/entities/requisition/model';

/** What people look for in a requisition. Every larger view has it in it. */
@Component({
  selector: 'entity-requisition-highlight',
  imports: [Icon, MoneyPipe],
  templateUrl: './requisition-highlight.html',
  styleUrl: './requisition-highlight.scss',
})
export class RequisitionHighlight {
  readonly requisition = input.required<Requisition>();
}
