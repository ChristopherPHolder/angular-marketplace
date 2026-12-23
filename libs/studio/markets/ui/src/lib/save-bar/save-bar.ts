import { Component, booleanAttribute, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { TooltipTrigger } from '@marketplace/design-system/tooltip';

/**
 * Stays at the bottom of a page of the studio: whether something is new, and
 * what to do about it. Saving never changes what visitors see.
 */
@Component({
  selector: 'studio-save-bar',
  imports: [Button, Icon, MarketLink, TextPipe, TooltipTrigger],
  templateUrl: './save-bar.html',
  styleUrl: './save-bar.scss',
})
export class SaveBar {
  /** Something changed since it was saved. */
  readonly unsaved = input.required<boolean>();
  /** What is saved isn't what visitors see. */
  readonly waiting = input(false, { transform: booleanAttribute });
  readonly busy = input(false, { transform: booleanAttribute });
  /** There is a change to take back. */
  readonly canStepBack = input(false);
  /** One that was taken back can be made again. */
  readonly canStepForward = input(false);
  /** Why saving didn't work. */
  readonly problem = input<string>();

  readonly saved = output<void>();
  readonly steppedBack = output<void>();
  readonly steppedForward = output<void>();
  /** Everything that isn't saved. */
  readonly discarded = output<void>();
}
