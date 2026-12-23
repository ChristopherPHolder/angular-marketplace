import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Contract } from '@marketplace/entities/contract/model';

/** What people look for in a contract. Every larger view has it in it. */
@Component({
  selector: 'entity-contract-highlight',
  imports: [DatePipe, MoneyPipe, TextPipe],
  templateUrl: './contract-highlight.html',
  styleUrl: './contract-highlight.scss',
})
export class ContractHighlight {
  readonly contract = input.required<Contract>();
}
