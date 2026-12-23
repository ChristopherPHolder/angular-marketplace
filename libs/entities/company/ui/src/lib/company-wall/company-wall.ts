import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Company } from '@marketplace/entities/company/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CompanyTitlePipe } from '../company-title-pipe';

/** The companies by their logo, large enough to recognise. */
@Component({
  selector: 'entity-company-wall',
  imports: [CompanyTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './company-wall.html',
  styleUrl: './company-wall.scss',
})
export class CompanyWall {
  readonly companies = input.required<readonly Company[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.companies().filter((one) => one.logo),
  );
  protected readonly without = computed(
    () => this.companies().length - this.pictured().length,
  );
}
