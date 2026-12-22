import { Component, computed, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Claim, whoseTurn } from '@marketplace/entities/claim/model';

/** What people look for in a claim. Cards, headers and hover cards share it. */
@Component({
  selector: 'entity-claim-highlight',
  imports: [Icon, MoneyPipe, TextPipe],
  templateUrl: './claim-highlight.html',
  styleUrl: './claim-highlight.scss',
})
export class ClaimHighlight {
  readonly claim = input.required<Claim>();

  protected readonly turn = computed(
    () =>
      ({
        buyer: 'It is the buyer’s turn',
        seller: 'It is the seller’s turn',
        us: 'We decide next',
        nobody: 'Nothing left to do',
      })[whoseTurn(this.claim())],
  );
}
