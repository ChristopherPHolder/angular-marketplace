import { Component, computed, input, viewChild } from '@angular/core';
import { SpeculativeLink } from '@rx-angular/speculative-link';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage, MediaTurntable } from '@marketplace/core/media/ui';
import { ScrolledThrough } from '@marketplace/core/motion/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Listing } from '@marketplace/entities/listing/model';
import { ProductHeroOptions } from '../product-hero-options';

/** A round and a bit, so that it ends in another place than it began. */
const TURN = 400;
const START = -20;

/**
 * One thing stays in view and turns while people scroll past it, and what there
 * is to say about it comes up point by point. People who asked for less movement
 * get all points at once.
 */
@Component({
  selector: 'blocks-product-hero-turning',
  imports: [
    MarketLink,
    MediaImage,
    MediaTurntable,
    ScrolledThrough,
    SpeculativeLink,
    TextPipe,
  ],
  templateUrl: './product-hero-turning.html',
  styleUrl: './product-hero-turning.scss',
  host: {
    '[style.--points]': 'options().points.length',
    '[style.--done]': 'progress()',
  },
})
export class ProductHeroTurning {
  readonly options = input.required<ProductHeroOptions>();
  readonly listings = input.required<readonly Listing[]>();

  private readonly track = viewChild(ScrolledThrough);
  /** From 0 to 1: how far people have scrolled through it. */
  protected readonly progress = computed(() => this.track()?.progress() ?? 0);
  protected readonly listing = computed(
    () =>
      this.listings().find(({ pictures }) => pictures[0]?.turntable) ??
      this.listings()[0],
  );
  protected readonly degrees = computed(() => START + this.progress() * TURN);
  protected readonly point = computed(() =>
    Math.min(
      this.options().points.length - 1,
      Math.floor(this.progress() * this.options().points.length),
    ),
  );
}
