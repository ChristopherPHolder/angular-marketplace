import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  CONTRACT_KIND_OPTIONS,
  Contract,
  contractOption,
} from '@marketplace/entities/contract/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ContractLabel } from '../contract-label/contract-label';
import { ContractTitlePipe } from '../contract-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-contract-row',
  imports: [
    Badge,
    CardLink,
    ContractLabel,
    ContractTitlePipe,
    DatePipe,
    Icon,
    MarketLink,
    MoneyPipe,
    TextPipe,
  ],
  templateUrl: './contract-row.html',
  styleUrl: './contract-row.scss',
})
export class ContractRow {
  readonly contract = input.required<Contract>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly kindOption = computed(() =>
    contractOption(CONTRACT_KIND_OPTIONS, this.contract().kind),
  );
}
