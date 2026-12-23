import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Link } from '@marketplace/design-system/link';
import { Listing } from '@marketplace/entities/listing/model';
import { HouseRules } from '@marketplace/operations/moderation/util';
import { compareRules } from './compare-rules';

/** Enough to see whether a rule is meant that way. */
const SHOWN = 8;

/** What rules that aren't saved yet would change for listings that are live. */
@Component({
  selector: 'operations-rules-effect',
  imports: [Badge, Link, MarketLink, TextPipe],
  templateUrl: './rules-effect.html',
  styleUrl: './rules-effect.scss',
})
export class RulesEffect {
  readonly listings = input.required<readonly Listing[]>();
  readonly saved = input.required<HouseRules>();
  readonly draft = input.required<HouseRules>();

  protected readonly effect = computed(() =>
    compareRules(this.listings(), this.saved(), this.draft()),
  );
  protected readonly groups = computed(() =>
    [
      { label: 'Found from now on', all: this.effect().newlyFound },
      { label: 'Not found anymore', all: this.effect().noLongerFound },
    ]
      .filter(({ all }) => all.length)
      .map(({ label, all }) => ({
        label,
        count: all.length,
        shown: all.slice(0, SHOWN),
        more: Math.max(0, all.length - SHOWN),
      })),
  );
}
