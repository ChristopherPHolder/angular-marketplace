import {
  Component,
  DOCUMENT,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { Actions } from '@marketplace/core/actions/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon, IconName } from '@marketplace/design-system/icon';
import { Menu, MenuItem } from '@marketplace/design-system/menu';
import { Seller } from '@marketplace/entities/seller/model';
import { OpeningMenu } from '@marketplace/interactions/opening-menus';

const ACTIONS: readonly {
  readonly name: string;
  readonly label: string;
  readonly icon: IconName;
}[] = [{ name: 'message.start', label: 'Write a message', icon: 'message' }];

/**
 * What can be done with it, the most useful first. Actions this market doesn’t
 * have are left out.
 */
@Component({
  selector: 'listing-seller-profile-page-actions-menu',
  imports: [Button, Icon, Menu, MenuItem, OpeningMenu, TextPipe],
  templateUrl: './seller-profile-page-actions-menu.html',
  styles: `
    :host {
      position: relative;
      display: flex;
      gap: calc(var(--space) * 2);
    }
    .menu {
      position: absolute;
      inset-block-start: 100%;
      inset-inline-end: 0;
      z-index: 2;
      min-inline-size: 14rem;
    }
    .said {
      position: absolute;
      inset-block-start: 100%;
      inset-inline-end: 0;
      font-size: 0.75rem;
      white-space: nowrap;
    }
  `,
})
export class SellerProfilePageActionsMenu {
  private readonly actions = inject(Actions);
  private readonly window = inject(DOCUMENT).defaultView;

  readonly seller = input.required<Seller>();

  protected readonly isOpen = signal(false);
  protected readonly said = signal('');
  protected readonly available = computed(() =>
    ACTIONS.filter(({ name }) => this.actions.isAvailable(name)),
  );

  protected run(name: string): void {
    void this.actions.run({ name, params: { sellerId: this.seller().id } });
  }

  protected async copyLink(): Promise<void> {
    try {
      await this.window?.navigator.clipboard.writeText(
        this.window.location.href,
      );
      this.said.set('Copied');
    } catch {
      this.said.set('This browser won’t let us copy it');
    }
  }

  protected print(): void {
    this.window?.print();
  }
}
