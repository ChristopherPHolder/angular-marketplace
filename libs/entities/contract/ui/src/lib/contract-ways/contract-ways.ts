import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Contract } from '@marketplace/entities/contract/model';

import { ContractBoard } from '../contract-board/contract-board';
import { ContractMonth } from '../contract-month/contract-month';
import { ContractTimeline } from '../contract-timeline/contract-timeline';
import { ContractComparison } from '../contract-comparison/contract-comparison';
import { ContractBreakdown } from '../contract-breakdown/contract-breakdown';
import { ContractFigures } from '../contract-figures/contract-figures';
import { ContractListSheet } from '../contract-list-sheet/contract-list-sheet';
import { ContractBulk } from '../contract-bulk/contract-bulk';

/** The contracts of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-contract-ways',
  imports: [
    ContractBoard,
    ContractBreakdown,
    ContractBulk,
    ContractComparison,
    ContractFigures,
    ContractListSheet,
    ContractMonth,
    ContractTimeline,
    TextPipe,
  ],
  templateUrl: './contract-ways.html',
  styleUrl: './contract-ways.scss',
})
export class ContractWays {
  readonly contracts = input.required<readonly Contract[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Contract['status'];
  }>();

  protected readonly way = signal('list');
}
