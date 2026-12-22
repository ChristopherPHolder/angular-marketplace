import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  ElementRef,
  inject,
  input,
  linkedSignal,
} from '@angular/core';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PhoneSheet } from '@marketplace/design-system/bottom-sheet';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { SkipLink } from '@marketplace/design-system/link';
import { SPLIT_SCREEN_OPTIONS } from '../split-screen-options';

/**
 * Two halves that scroll by themselves. Drag the line between them, or move it
 * with the arrow keys. On a phone the page slides over the second half like a
 * sheet of paper.
 */
@Component({
  selector: 'layout-frame-split-screen',
  imports: [Button, Icon, NgTemplateOutlet, PhoneSheet, SkipLink, TextPipe],
  templateUrl: './split-screen.html',
  styleUrl: './split-screen.scss',
  host: {
    '[class.aside-first]': 'options().asideFirst',
    '[style.--share]': "slots()['aside'] ? share() : 100",
  },
})
export class SplitScreen {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(SPLIT_SCREEN_OPTIONS.standard, {
    transform: SPLIT_SCREEN_OPTIONS.read,
  });

  protected readonly share = linkedSignal(() => this.options().share);
  private readonly host =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected step(event: Event, right: number): void {
    event.preventDefault();
    this.resize(this.share() + (this.isOnTheLeft() ? right : -right));
  }

  protected grab({ target, pointerId }: PointerEvent): void {
    if (target instanceof Element) target.setPointerCapture(pointerId);
  }

  protected drag({ target, pointerId, clientX }: PointerEvent): void {
    if (!(target instanceof Element) || !target.hasPointerCapture(pointerId))
      return;
    const { left, width } = this.host.getBoundingClientRect();
    const before = ((clientX - left) / width) * 100;
    this.resize(this.isOnTheLeft() ? before : 100 - before);
  }

  /** The page, unless the other half comes first or people read from right to left. */
  private isOnTheLeft(): boolean {
    return this.options().asideFirst === this.host.matches(':dir(rtl)');
  }

  private resize(share: number): void {
    this.share.set(Math.min(70, Math.max(30, Math.round(share))));
  }
}
