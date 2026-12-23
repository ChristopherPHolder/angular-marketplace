import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Icon } from '@marketplace/design-system/icon';
import {
  ContractState as State,
  MyContract,
  contractState,
  signatureOf,
} from '@marketplace/purchase/contracts/util';

const WORDS: Readonly<
  Record<
    State,
    { readonly tone: 'info' | 'success' | 'warning'; readonly text: string }
  >
> = {
  'your-turn': {
    tone: 'warning',
    text: 'Read it in peace. It counts once both of you have signed.',
  },
  'their-turn': {
    tone: 'info',
    text: 'You have signed. Now {name} has to.',
  },
  signed: {
    tone: 'success',
    text: 'Both of you have signed. It stays here, and nobody can change it.',
  },
  'called-off': {
    tone: 'info',
    text: 'The order was called off, so there is nothing to sign.',
  },
};

/** How far a contract is, and who has signed it. */
@Component({
  selector: 'purchase-contract-state',
  imports: [Alert, DatePipe, Icon, TextPipe],
  templateUrl: './contract-state.html',
  styleUrl: './contract-state.scss',
})
export class ContractState {
  readonly contract = input.required<MyContract>();

  protected readonly words = computed(
    () => WORDS[contractState(this.contract(), this.contract().side)],
  );
  protected readonly sides = computed(() => {
    const contract = this.contract();
    return (['seller', 'buyer'] as const).map((side) => ({
      side,
      name: contract[side].name,
      isYou: side === contract.side,
      signature: signatureOf(contract, side),
    }));
  });
  /** Who else it takes. */
  protected readonly other = computed(
    () => this.sides().find(({ isYou }) => !isYou)?.name ?? '',
  );
}
