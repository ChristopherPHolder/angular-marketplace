import { NgTemplateOutlet } from '@angular/common';
import { Component, TemplateRef, contentChild, input } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingLook, LoadingState } from '@marketplace/design-system/skeleton';
import { Shown } from '@marketplace/product/basics/util';

/**
 * The same around every widget about a listing: its heading, and what stands
 * there while it loads, when that fails and when there is nothing. What it
 * shows is only created once there is something:
 *
 * ```html
 * <product-frame [of]="listing" [heading]="options.title" like="table">
 *   <ng-template>…</ng-template>
 * </product-frame>
 * ```
 */
@Component({
  selector: 'product-frame',
  imports: [EmptyState, ErrorMessage, LoadingState, NgTemplateOutlet, TextPipe],
  templateUrl: './frame.html',
  styleUrl: './frame.scss',
})
export class Frame {
  readonly of = input.required<Shown>();
  /** In English, as the market wrote it. */
  readonly heading = input('');
  /** A sentence below the heading. */
  readonly intro = input('');
  /** What to say when there is nothing, where the market wants that. */
  readonly nothing = input('The seller hasn’t said anything about this yet');
  readonly like = input<LoadingLook>('text');
  readonly count = input<number>();
  readonly size = input<string>();

  protected readonly content = contentChild.required(TemplateRef);
}
