import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Partner } from '@marketplace/entities/partner/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PartnerTitlePipe } from '../partner-title-pipe';

/** The partners by their logo, large enough to recognise. */
@Component({
  selector: 'entity-partner-wall',
  imports: [MarketLink, NumberPipe, PartnerTitlePipe, TextPipe],
  templateUrl: './partner-wall.html',
  styleUrl: './partner-wall.scss',
})
export class PartnerWall {
  readonly partners = input.required<readonly Partner[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.partners().filter((one) => one.logo),
  );
  protected readonly without = computed(
    () => this.partners().length - this.pictured().length,
  );
}
