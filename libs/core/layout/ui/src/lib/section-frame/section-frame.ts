import { Component, computed, inject, input } from '@angular/core';
import { SectionLook } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { UniqueIds } from '@marketplace/toolkit/ids';

/** Only from the server the page came from. */
const PICTURE = /^\/(?!\/)[\w./-]+$/;

/**
 * The words around a part of a page, and the ground it stands on. That reaches
 * from one side of the window to the other, however narrow the page is.
 */
@Component({
  selector: 'core-section-frame',
  imports: [Button, Icon, MarketLink, TextPipe],
  templateUrl: './section-frame.html',
  styleUrl: './section-frame.scss',
  host: {
    '[attr.aria-labelledby]': 'look().title ? titleId : null',
    '[attr.role]': "look().title ? 'region' : null",
    '[attr.data-ground]': 'look().ground',
    '[attr.data-heading]': "look().heading ?? 'above'",
  },
})
export class SectionFrame {
  readonly look = input.required<SectionLook>();

  protected readonly titleId = inject(UniqueIds).next('core-section-title');
  protected readonly picture = computed(() => {
    const { ground, picture = '' } = this.look();
    return ground === 'picture' && PICTURE.test(picture) ? picture : undefined;
  });
  protected readonly hasHeading = computed(() => {
    const { badge, link, text, title } = this.look();
    return !!(badge || title || text || (link && link.at !== 'end'));
  });
}
