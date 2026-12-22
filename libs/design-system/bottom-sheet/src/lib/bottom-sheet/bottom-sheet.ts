import {
  booleanAttribute,
  Component,
  ElementRef,
  input,
  model,
  signal,
  viewChild,
  inject,
} from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { Modal } from '@marketplace/design-system/dialog';

/** Comes up from the edge a thumb reaches. Pull it down to send it away. */
@Component({
  selector: 'ds-bottom-sheet',
  imports: [Modal],
  templateUrl: './bottom-sheet.html',
  styleUrl: './bottom-sheet.scss',
})
export class BottomSheet {
  readonly open = model(false);
  readonly heading = input.required<string>();
  readonly closeLabel = input.required<string>();
  /** `full` leaves only a strip of the page, for long lists and maps. */
  readonly height = input<'content' | 'full'>('content');
  /** Without it, only the content can close the sheet. */
  readonly dismissible = input(true, { transform: booleanAttribute });

  protected readonly headingId = inject(UniqueIds).next('ds-bottom-sheet');
  protected readonly pulled = signal(0);
  protected readonly pulling = signal(false);

  private readonly sheet = viewChild.required<ElementRef<HTMLElement>>('sheet');
  private from = 0;
  private startedAt = 0;

  protected grab(event: PointerEvent): void {
    if (!this.dismissible() || !event.isPrimary) return;
    this.pulling.set(true);
    this.from = event.clientY;
    this.startedAt = event.timeStamp;
    const header = event.currentTarget as Element;
    // Follows the finger outside the header too. Not on the close button.
    if (!(event.target as Element).closest('button')) {
      header.setPointerCapture?.(event.pointerId);
    }
  }

  protected pull(event: PointerEvent): void {
    if (this.pulling()) {
      this.pulled.set(Math.max(0, event.clientY - this.from));
    }
  }

  protected release(event: PointerEvent): void {
    if (!this.pulling()) return;
    const speed = this.pulled() / Math.max(1, event.timeStamp - this.startedAt);
    const far = this.pulled() > this.sheet().nativeElement.offsetHeight / 3;
    const flicked = this.pulled() > 24 && speed > 0.5;
    if (this.pulled() > 0 && (far || flicked)) this.open.set(false);
    this.stop();
  }

  protected stop(): void {
    this.pulling.set(false);
    this.pulled.set(0);
  }
}
