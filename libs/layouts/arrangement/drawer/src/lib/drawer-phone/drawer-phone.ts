import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, linkedSignal } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readDrawerOptions } from '../drawer-options';
import { Modal } from '../modal';

let instances = 0;

/** A sheet from below. Pull its handle down to close it or up to enlarge it, or tap it. */
@Component({
  selector: 'layout-drawer-phone',
  imports: [Modal, NgTemplateOutlet, TextPipe],
  templateUrl: './drawer-phone.html',
  styleUrl: './drawer-phone.scss',
})
export class DrawerPhone {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readDrawerOptions(this.options()),
  );
  protected readonly id = `layout-drawer-phone-${instances++}`;
  protected readonly label = computed(
    () => this.settings().label || this.items().at(0)?.label,
  );
  protected readonly isTall = linkedSignal(
    () => this.settings().phoneHeight === 'most',
  );
  /** How far the finger is from where it started. */
  protected readonly pulled = linkedSignal(() => 0);
  private start?: number;
  private wasPulled = false;

  protected grab(event: PointerEvent): void {
    (event.target as HTMLElement).setPointerCapture?.(event.pointerId);
    this.start = event.clientY;
    this.wasPulled = false;
  }

  protected pull(event: PointerEvent): void {
    if (this.start !== undefined) this.pulled.set(event.clientY - this.start);
  }

  protected letGo(dialog: Modal): void {
    const pulled = this.pulled();
    this.start = undefined;
    this.pulled.set(0);
    this.wasPulled = Math.abs(pulled) > 10;
    if (pulled > 80) dialog.close();
    if (pulled < -40) this.isTall.set(true);
  }

  /** A browser also reports a click after pulling. That one isn't meant. */
  protected tap(): void {
    if (!this.wasPulled) this.isTall.set(!this.isTall());
    this.wasPulled = false;
  }
}
