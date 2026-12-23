import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  CONTRACT_STATUSES,
  Contract,
  contractOption,
} from '@marketplace/entities/contract/model';

/** Where it stands, in a word and a color: draft, being agreed, signed, ended, cancelled. */
@Component({
  selector: 'entity-contract-label',
  imports: [Badge, TextPipe],
  templateUrl: './contract-label.html',
  styleUrl: './contract-label.scss',
})
export class ContractLabel {
  readonly contract = input.required<Contract>();

  protected readonly status = computed(() =>
    contractOption(CONTRACT_STATUSES, this.contract().status),
  );
}
