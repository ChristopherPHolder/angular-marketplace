import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Countdown } from '@marketplace/design-system/countdown';
import { BID_KIND, Bid } from '@marketplace/entities/bid/model';
import { MyLot } from '@marketplace/purchase/auctions/util';
import { ThingRow } from '@marketplace/purchase/parts/ui';

/** So shortly before the end, people should hurry. */
const HURRY = 60;
const DAY = 86_400_000;

/** Lots with what somebody bid on them, and what they can do now. */
@Component({
  selector: 'purchase-lot-list',
  imports: [
    Badge,
    Button,
    Countdown,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NgTemplateOutlet,
    TextPipe,
    ThingRow,
  ],
  templateUrl: './lot-list.html',
  styleUrl: './lot-list.scss',
})
export class LotList {
  readonly lots = input.required<readonly MyLot[]>();

  protected readonly hurry = HURRY;
  protected readonly looks: Readonly<
    Partial<Record<Bid['status'], 'good' | 'urgent' | 'over'>>
  > = { won: 'good', outbid: 'urgent', lost: 'over' };

  /** Seconds are only in the way of something that is days away. */
  protected isSoon({ bid }: MyLot): boolean {
    return Date.parse(bid.endsAt) - Date.now() < DAY;
  }

  protected statusOf({ bid }: MyLot) {
    return BID_KIND.statuses?.find(({ value }) => value === bid.status);
  }
}
