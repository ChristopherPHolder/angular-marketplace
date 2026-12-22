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
import { Listing } from '@marketplace/entities/listing/model';
import { OpeningMenu } from '@marketplace/interactions/opening-menus';

const ACTIONS: readonly {
  readonly name: string;
  readonly label: string;
  readonly icon: IconName;
}[] = [
  { name: 'bag.add', label: 'Add to bag', icon: 'bag' },
  { name: 'saved.toggle', label: 'Save it for later', icon: 'heart' },
  { name: 'compare.add', label: 'Compare', icon: 'copy' },
  { name: 'offer.start', label: 'Make an offer', icon: 'tag' },
  { name: 'report.start', label: 'Report it', icon: 'flag' },
];

/**
 * What can be done with it, the most useful first. Actions this market doesn’t
 * have are left out.
 */
@Component({
  selector: 'listing-listing-details-page-actions-menu',
  imports: [Button, Icon, Menu, MenuItem, OpeningMenu, TextPipe],
  templateUrl: './listing-details-page-actions-menu.html',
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
export class ListingDetailsPageActionsMenu {
  private readonly actions = inject(Actions);
  private readonly window = inject(DOCUMENT).defaultView;

  readonly listing = input.required<Listing>();

  protected readonly isOpen = signal(false);
  protected readonly said = signal('');
  protected readonly available = computed(() =>
    ACTIONS.filter(({ name }) => this.actions.isAvailable(name)),
  );

  protected run(name: string): void {
    void this.actions.run({ name, params: { listingId: this.listing().id } });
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
