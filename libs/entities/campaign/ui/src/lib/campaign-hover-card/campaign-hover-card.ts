import {
  Component,
  DestroyRef,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  CAMPAIGN_STATUSES,
  Campaign,
  campaignOption,
} from '@marketplace/entities/campaign/model';
import { UniqueIds } from '@marketplace/toolkit/ids';

import { CampaignHighlight } from '../campaign-highlight/campaign-highlight';
import { CampaignLabel } from '../campaign-label/campaign-label';

/** Moving the mouse across a page shouldn't open ten of them. In milliseconds. */
const DELAY = 250;

/** Its name, and more about it next to it when somebody points at it or reaches it with the keyboard. Escape puts it away. */
@Component({
  selector: 'entity-campaign-hover-card',
  imports: [Badge, CampaignHighlight, CampaignLabel, TextPipe],
  templateUrl: './campaign-hover-card.html',
  styleUrl: './campaign-hover-card.scss',
  host: {
    '(pointerenter)': 'point($event)',
    '(pointerleave)': 'close()',
    '(focusin)': 'isOpen.set(true)',
    '(focusout)': 'close()',
    '(keydown.escape)': 'close()',
  },
})
export class CampaignHoverCard {
  readonly campaign = input.required<Campaign>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly status = computed(() =>
    campaignOption(CAMPAIGN_STATUSES, this.campaign().status),
  );
  protected readonly panelId = inject(UniqueIds).next(
    'entity-campaign-hover-card',
  );
  protected readonly isOpen = signal(false);
  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  /** A finger can't point: a tap moves the focus here instead. */
  protected point({ pointerType }: PointerEvent): void {
    if (pointerType === 'touch') return;
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.isOpen.set(true), DELAY);
  }

  protected close(): void {
    clearTimeout(this.timer);
    this.isOpen.set(false);
  }
}
