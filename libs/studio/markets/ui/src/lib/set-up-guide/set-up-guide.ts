import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';

/** A page on the way, as much as a link to it needs. */
interface StepLink {
  readonly label: string;
  readonly path: string;
}

/** Where a page is on the way to a market that can open. */
export interface SetUpPlace {
  /** Counted from one. */
  readonly number: number;
  readonly of: number;
  readonly label: string;
  readonly back?: StepLink;
  /** Missing at the last step: what follows is looking it over. */
  readonly next?: StepLink;
  /** The page with every step, where the market is opened. */
  readonly overview: string;
}

/**
 * Leads from one decision to the next while a market is set up: which step
 * this page is, the one before, and the one that follows.
 */
@Component({
  selector: 'studio-set-up-guide',
  imports: [Button, Icon, MarketLink, TextPipe],
  templateUrl: './set-up-guide.html',
  styleUrl: './set-up-guide.scss',
})
export class SetUpGuide {
  readonly place = input.required<SetUpPlace>();
}
