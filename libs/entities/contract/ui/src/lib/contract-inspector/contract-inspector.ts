import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Contract } from '@marketplace/entities/contract/model';

import { ContractDetailPanel } from '../contract-detail-panel/contract-detail-panel';
import { ContractPrintSheet } from '../contract-print-sheet/contract-print-sheet';
import { ContractQuickEdit } from '../contract-quick-edit/contract-quick-edit';
import { ContractActivity } from '../contract-activity/contract-activity';
import { ContractFlow } from '../contract-flow/contract-flow';

/** More ways to look at one contract. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-contract-inspector',
  imports: [
    ContractActivity,
    ContractDetailPanel,
    ContractFlow,
    ContractPrintSheet,
    ContractQuickEdit,
    TextPipe,
  ],
  templateUrl: './contract-inspector.html',
  styleUrl: './contract-inspector.scss',
})
export class ContractInspector {
  readonly contract = input.required<Contract>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Contract>>();

  protected readonly way = signal('');
}
