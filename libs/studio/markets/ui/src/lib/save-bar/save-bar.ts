import { Component, booleanAttribute, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';

/**
 * Stays at the bottom of a page of the studio: whether something is new, and
 * what to do about it. Saving never changes what visitors see.
 */
@Component({
  selector: 'studio-save-bar',
  imports: [Button, MarketLink, TextPipe],
  templateUrl: './save-bar.html',
  styleUrl: './save-bar.scss',
})
export class SaveBar {
  /** Something changed since it was saved. */
  readonly unsaved = input.required<boolean>();
  /** What is saved isn't what visitors see. */
  readonly waiting = input(false, { transform: booleanAttribute });
  readonly busy = input(false, { transform: booleanAttribute });
  /** Why saving didn't work. */
  readonly problem = input<string>();

  readonly saved = output<void>();
  readonly undone = output<void>();
}
