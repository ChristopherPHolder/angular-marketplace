import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { Params } from '@angular/router';
import { MarketStore, SectionLook } from '@marketplace/core/configuration/util';
import { PageHeading, SectionFrame } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Alert } from '@marketplace/design-system/alert';

export type EntranceTab = 'sign-in' | 'register';

const TABS = [
  { name: 'sign-in', label: 'Sign in', path: 'account/access' },
  {
    name: 'register',
    label: 'Create an account',
    path: 'account/access/register',
  },
] as const;

/**
 * One short question in the middle of the page, what went wrong with the last
 * answer, and other ways below it: `<a slot="others">`.
 *
 * A market can put a picture behind it, and tabs above the two pages that say
 * which of them they are. A link from one to the other goes in
 * `slot="other-tab"`, which those markets don't need.
 */
@Component({
  selector: 'account-access-card',
  imports: [
    Alert,
    MarketLink,
    NgTemplateOutlet,
    PageHeading,
    SectionFrame,
    TextPipe,
  ],
  templateUrl: './access-card.html',
  styleUrl: './access-card.scss',
})
export class AccessCard {
  private readonly market = inject(MarketStore);

  readonly heading = input.required<string>();
  readonly intro = input('');
  readonly problem = input<string>();
  /** Which of the two pages this is. */
  readonly tab = input<EntranceTab>();
  /** For the links in the tabs, such as where to go on afterwards. */
  readonly tabParams = input<Params>({});

  private readonly choices = computed(
    () => this.market.configuration().identity?.entrance,
  );
  protected readonly hasTabs = computed(
    () => this.choices()?.tabs === true && this.tab() !== undefined,
  );
  protected readonly ground = computed<SectionLook | undefined>(() => {
    const picture = this.choices()?.picture;
    return picture ? { ground: 'picture', picture } : undefined;
  });
  protected readonly tabs = TABS;
}
