import { Component, computed, input, signal } from '@angular/core';
import { RecordEntry } from '@marketplace/core/activity/util';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MediaGallery } from '@marketplace/core/media/ui';
import { Lightbox } from '@marketplace/design-system/lightbox';
import { CLAIM_WISH_OPTIONS, Claim } from '@marketplace/entities/claim/model';

/** What both of them say, next to each other, so neither side is read first. */
@Component({
  selector: 'operations-both-sides',
  imports: [ChoicePipe, DatePipe, Lightbox, MediaGallery, TextPipe],
  templateUrl: './both-sides.html',
  styleUrl: './both-sides.scss',
})
export class BothSides {
  readonly claim = input.required<Claim>();
  readonly sellerName = input<string>();
  /** The oldest first. */
  readonly said = input.required<readonly RecordEntry[]>();

  protected readonly wishes = CLAIM_WISH_OPTIONS;
  protected readonly buyerSaid = computed(() => this.saidBy('maker'));
  protected readonly sellerSaid = computed(() => this.saidBy('seller'));
  protected readonly weSaid = computed(() => this.saidBy('staff'));

  protected readonly picture = signal(0);
  protected readonly isLarge = signal(false);

  protected enlarge(index: number): void {
    this.picture.set(index);
    this.isLarge.set(true);
  }

  private saidBy(side: RecordEntry['side']): readonly RecordEntry[] {
    return this.said().filter((entry) => entry.side === side);
  }
}
