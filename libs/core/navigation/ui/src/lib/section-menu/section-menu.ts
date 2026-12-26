import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
  linkedSignal,
} from '@angular/core';
import { Router, RouterLinkActive } from '@angular/router';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon, IconName } from '@marketplace/design-system/icon';
import { MarketLink } from '../market-link/market-link';

export interface MenuPlace {
  readonly label: string;
  readonly path: string;
}

/** Places that belong together. Without a label it is the only group. */
export interface MenuSection {
  readonly label?: string;
  readonly places: readonly MenuPlace[];
}

/**
 * The menu of a back office: many places in groups, and below the open one its
 * pages. A column where there is room for one. On a phone a button that says
 * where somebody is, and opens it.
 */
@Component({
  selector: 'core-section-menu',
  imports: [Icon, MarketLink, RouterLinkActive, TextPipe],
  templateUrl: './section-menu.html',
  styleUrl: './section-menu.scss',
})
export class SectionMenu {
  readonly sections = input.required<readonly MenuSection[]>();
  /** The path of the place somebody is at. */
  readonly current = input<string>();
  /** The pages of that place. */
  readonly pages = input<readonly MenuPlace[]>([]);
  /** What a phone shows beside the name of the place. */
  readonly icon = input<IconName>('menu');
  /** Shows the places of one group at a time, for a menu that would be long. */
  readonly folds = input(false, { transform: booleanAttribute });

  protected readonly place = computed(() =>
    this.sections()
      .flatMap(({ places }) => places)
      .find(({ path }) => path === this.current()),
  );
  private readonly group = computed(
    () =>
      this.sections().find(({ places }) =>
        places.some(({ path }) => path === this.current()),
      )?.label,
  );
  /** The group somebody is in, until they look into another one. */
  protected readonly unfolded = linkedSignal(() => this.group());
  /** Only matters on a phone. It closes behind whoever went somewhere. */
  protected readonly isOpen = linkedSignal({
    source: inject(Router).lastSuccessfulNavigation,
    computation: () => false,
  });
}
