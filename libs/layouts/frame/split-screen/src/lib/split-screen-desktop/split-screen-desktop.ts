import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  computed,
  ElementRef,
  inject,
  input,
  linkedSignal,
} from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readSplitScreenOptions } from '../split-screen-options';

/** Two halves that scroll by themselves. Drag the line between them, or move it with the arrow keys. */
@Component({
  selector: 'layout-frame-split-screen-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './split-screen-desktop.html',
  styleUrl: './split-screen-desktop.scss',
  host: { '[class.aside-first]': 'settings().asideFirst' },
})
export class SplitScreenDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readSplitScreenOptions(this.options()),
  );
  protected readonly share = linkedSignal(() => this.settings().share);
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;

  protected resize(share: number): void {
    this.share.set(Math.min(70, Math.max(30, Math.round(share))));
  }

  protected step(event: Event, by: number): void {
    event.preventDefault();
    this.resize(this.share() + (this.settings().asideFirst ? -by : by));
  }

  protected drag(event: PointerEvent): void {
    if (
      !(event.target instanceof Element) ||
      !event.target.hasPointerCapture(event.pointerId)
    )
      return;
    const { left, width } = this.host.getBoundingClientRect();
    const before = ((event.clientX - left) / width) * 100;
    this.resize(this.settings().asideFirst ? 100 - before : before);
  }

  protected grab(event: PointerEvent): void {
    if (event.target instanceof Element)
      event.target.setPointerCapture(event.pointerId);
  }
}
