import {
  Component,
  DOCUMENT,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { ActionParams, Actions } from '@marketplace/core/actions/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Tracker } from '@marketplace/core/tracking/util';
import { Button } from '@marketplace/design-system/button';
import { Icon, IconName } from '@marketplace/design-system/icon';
import { Menu, MenuItem } from '@marketplace/design-system/menu';
import { OpeningMenu } from '@marketplace/interactions/opening-menus';

export interface MenuAction {
  /** Such as `offer.start`. */
  readonly name: string;
  readonly label: string;
  readonly icon: IconName;
  /** What the page is there for, such as buying. It stands out while it is in sight. */
  readonly isMain?: boolean;
}

/**
 * What can be done with something: the most useful as a button, the others
 * behind “More”, together with copying its link and printing it. Actions this
 * market doesn’t have, or this person can’t use, are left out. What is written
 * inside comes between the two, such as `<core-action-toggle>`.
 */
@Component({
  selector: 'core-actions-menu',
  imports: [Button, Icon, Menu, MenuItem, OpeningMenu, TextPipe],
  templateUrl: './actions-menu.html',
  styleUrl: './actions-menu.scss',
})
export class ActionsMenu {
  private readonly runner = inject(Actions);
  private readonly tracker = inject(Tracker);
  private readonly window = inject(DOCUMENT).defaultView;

  /** The most useful first. */
  readonly actions = input<readonly MenuAction[]>([]);
  /** What they are about: `{ listingId: 'demo:4' }`. */
  readonly params = input<ActionParams>({});

  protected readonly isOpen = signal(false);
  protected readonly said = signal('');
  protected readonly available = computed(() =>
    this.actions().filter(({ name }) => this.runner.isAvailable(name)),
  );

  protected run({ name }: MenuAction): void {
    void this.runner.run({ name, params: this.params() });
  }

  protected async copyLink(): Promise<void> {
    try {
      await this.window?.navigator.clipboard.writeText(
        this.window.location.href,
      );
      this.said.set('Copied');
      const { listingId } = this.params();
      this.tracker.track({
        type: 'click',
        target: 'link.share',
        ...(listingId ? { listing: listingId } : {}),
      });
    } catch {
      this.said.set('This browser won’t let us copy it');
    }
  }

  protected print(): void {
    this.window?.print();
  }
}
