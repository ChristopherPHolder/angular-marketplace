import { Component, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon, IconName, isIconName } from '@marketplace/design-system/icon';
import { safeWebsite } from '@marketplace/toolkit/urls';

/** Where the market is on other sites. Nothing when it is nowhere else. */
@Component({
  selector: 'mkt-social-links',
  imports: [Icon, TextPipe],
  template: `@if (profiles().length) {
    <ul [attr.aria-label]="'Follow us' | text">
      @for (profile of profiles(); track profile.address) {
        <li>
          <a
            target="_blank"
            rel="noopener"
            [href]="profile.address"
            [attr.aria-label]="profile.label"
          >
            <ds-icon [name]="profile.icon" [size]="18" />
          </a>
        </li>
      }
    </ul>
  }`,
  styles: `
    ul {
      display: flex;
      gap: calc(var(--space) * 2);
      margin: 0;
      padding: 0;
      list-style: none;
    }

    a {
      display: grid;
      place-items: center;
      inline-size: 40px;
      block-size: 40px;
      border: 1px solid currentcolor;
      border-radius: 50%;
      color: inherit;

      &:hover {
        background: color-mix(in srgb, currentcolor 12%, transparent);
      }
    }

    @media (pointer: coarse) {
      a {
        inline-size: 44px;
        block-size: 44px;
      }
    }
  `,
})
export class SocialLinks {
  private readonly market = inject(MarketStore);

  protected readonly profiles = computed(() =>
    (this.market.configuration().identity?.profiles ?? []).flatMap(
      ({ label, address, icon = '' }) => {
        const safe = safeWebsite(address);
        const name: IconName = isIconName(icon) ? icon : 'external-link';
        return safe ? [{ label, address: safe, icon: name }] : [];
      },
    ),
  );
}
