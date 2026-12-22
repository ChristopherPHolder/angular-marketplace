import { Component, computed, input, linkedSignal, model } from '@angular/core';
import { Modal } from '@marketplace/design-system/dialog';
import { Icon } from '@marketplace/design-system/icon';

export interface LightboxPicture {
  readonly src: string;
  readonly alt: string;
  readonly caption?: string;
}

/** How far a finger has to move sideways to count as a swipe, in pixels. */
const SWIPE = 48;

/** Pictures over the whole screen. Arrow keys and swiping go through them. */
@Component({
  selector: 'ds-lightbox',
  imports: [Icon, Modal],
  templateUrl: './lightbox.html',
  styleUrl: './lightbox.scss',
  host: {
    '(keydown.arrowLeft)': 'show(current() - 1)',
    '(keydown.arrowRight)': 'show(current() + 1)',
    '(keydown.home)': 'show(0)',
    '(keydown.end)': 'show(last())',
  },
})
export class Lightbox {
  readonly pictures = input.required<readonly LightboxPicture[]>();
  readonly open = model(false);
  /** The picture being shown, counted from 0. */
  readonly index = model(0);

  readonly label = input.required<string>();
  readonly closeLabel = input.required<string>();
  readonly previousLabel = input.required<string>();
  readonly nextLabel = input.required<string>();

  protected readonly last = computed(() => this.pictures().length - 1);
  /** The index can come from an address, so it may not exist. */
  protected readonly current = computed(() =>
    Math.max(0, Math.min(this.last(), this.index())),
  );
  protected readonly picture = computed(() =>
    this.pictures().at(this.current()),
  );
  protected readonly loading = linkedSignal(() => Boolean(this.picture()?.src));

  private swipeStart: number | null = null;

  protected show(index: number): void {
    if (index < 0 || index > this.last()) return;
    this.index.set(index);
  }

  protected startSwipe(event: PointerEvent): void {
    this.swipeStart = event.pointerType === 'mouse' ? null : event.clientX;
  }

  protected endSwipe(event: PointerEvent): void {
    if (this.swipeStart === null) return;
    const distance = event.clientX - this.swipeStart;
    this.swipeStart = null;
    if (Math.abs(distance) < SWIPE) return;
    this.show(this.current() + (distance < 0 ? 1 : -1));
  }
}
