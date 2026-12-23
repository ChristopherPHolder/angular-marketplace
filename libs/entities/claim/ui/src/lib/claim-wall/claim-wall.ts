import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Claim } from '@marketplace/entities/claim/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ClaimTitlePipe } from '../claim-title-pipe';

/** The claims by their pictures, large enough to recognise. */
@Component({
  selector: 'entity-claim-wall',
  imports: [ClaimTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './claim-wall.html',
  styleUrl: './claim-wall.scss',
})
export class ClaimWall {
  readonly claims = input.required<readonly Claim[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.claims().filter((one) => one.evidence?.[0]),
  );
  protected readonly without = computed(
    () => this.claims().length - this.pictured().length,
  );
}
