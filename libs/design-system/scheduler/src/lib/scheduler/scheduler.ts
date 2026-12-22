import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  ElementRef,
  Injector,
  TemplateRef,
  afterNextRender,
  computed,
  contentChild,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';
import {
  SchedulerColumn,
  SchedulerEntry,
  SchedulerTime,
  clockTime,
  endAt,
  lanesOf,
  moveTo,
} from './schedule';

export interface SchedulerMove extends SchedulerTime {
  readonly id: string;
}

interface Lifted extends SchedulerMove {
  readonly pulls: 'all' | 'end';
  /** Minutes between the start and the pointer. Missing when keys move it. */
  readonly grip?: number;
}

/** A pointer that moves less than this wanted to open the entry. In pixels. */
const STILL = 4;

/**
 * A day with a column for each room, person or vehicle. Drag an entry, or its
 * lower edge to change how long it takes. With the keyboard, Space picks it up,
 * the arrow keys move it, Shift with up and down changes its end, Space puts it
 * down and Escape back. Without the room for columns it is a list for each.
 *
 * It says what somebody wants with `moved`, and shows what `entries` say. What
 * an entry shows comes in an `<ng-template let-entry>`.
 */
@Component({
  selector: 'ds-scheduler',
  imports: [NgTemplateOutlet],
  templateUrl: './scheduler.html',
  styleUrl: './scheduler.scss',
  host: {
    '[style.--hours]': '(to() - from()) / 60',
    '[style.--columns]': 'columns().length',
    '(pointermove)': 'drag($event)',
    '(pointerup)': 'drop()',
    '(pointercancel)': 'lifted.set(undefined)',
  },
})
export class Scheduler<T extends SchedulerEntry> {
  readonly label = input.required<string>();
  readonly columns = input.required<readonly SchedulerColumn[]>();
  readonly entries = input.required<readonly T[]>();
  /** The day begins and ends then, in minutes since midnight. */
  readonly from = input(8 * 60);
  readonly to = input(20 * 60);
  /** Entries begin and end only at multiples of this, in minutes. */
  readonly step = input(15);
  /** When a column isn't free for anything, such as before a room opens. */
  readonly closed = input<readonly SchedulerTime[]>([]);
  /** A line across the day, for the current time. */
  readonly now = input<number>();
  readonly timeText = input(clockTime);
  /** The name of an entry, read out again while it moves: "Yoga, Hall, 09:00 to 10:00". */
  readonly placeText =
    input.required<
      (entry: T, column: string, start: string, end: string) => string
    >();
  /** Shown for a column without entries, where it is a list. */
  readonly emptyText = input.required<string>();
  /** How the keys work, read out after the name of an entry. */
  readonly help = input<string>();

  readonly moved = output<SchedulerMove>();
  /** Somebody wants to see an entry. */
  readonly chosen = output<T>();
  /** Somebody pressed where nothing is. A keyboard can't, so have a button too. */
  readonly picked = output<{
    readonly column: string;
    readonly start: number;
  }>();

  protected readonly content =
    contentChild.required<TemplateRef<{ $implicit: T }>>(TemplateRef);
  protected readonly helpId = inject(UniqueIds).next('ds-scheduler');
  private readonly host =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly injector = inject(Injector);
  private refocusing = false;
  private pressed?: { readonly entry: T; readonly event: PointerEvent };
  private wasDragged = false;

  protected readonly lifted = signal<Lifted | undefined>(undefined);
  private readonly day = computed(() => ({
    from: this.from(),
    to: this.to(),
    step: this.step(),
  }));
  protected readonly hours = computed(() => {
    const first = Math.ceil(this.from() / 60);
    const last = Math.floor(this.to() / 60);
    return Array.from(
      { length: last - first + 1 },
      (_, index) => (first + index) * 60,
    );
  });
  protected readonly board = computed(() => {
    const lifted = this.lifted();
    const entries = this.entries().map((entry) =>
      entry.id === lifted?.id
        ? {
            of: entry,
            column: lifted.column,
            start: lifted.start,
            end: lifted.end,
          }
        : {
            of: entry,
            column: entry.column,
            start: entry.start,
            end: entry.end,
          },
    );
    return this.columns().map((column) => ({
      column,
      closed: this.closed().filter((time) => time.column === column.id),
      lanes: lanesOf(entries.filter((entry) => entry.column === column.id)),
    }));
  });
  protected readonly announcement = computed(() => {
    const lifted = this.lifted();
    const entry = this.entries().find(({ id }) => id === lifted?.id);
    return lifted && entry ? this.nameOf(entry, lifted) : '';
  });

  protected nameOf(entry: T, { column, start, end }: SchedulerTime): string {
    const place = this.columns().find(({ id }) => id === column);
    return this.placeText()(
      entry,
      place?.label ?? '',
      this.timeText()(start),
      this.timeText()(end),
    );
  }

  /** How far down in the day, for CSS. */
  protected share(minutes: number): string {
    return `${((minutes - this.from()) / (this.to() - this.from())) * 100}%`;
  }

  protected press(event: PointerEvent, entry: T): void {
    this.wasDragged = false;
    if (event.button !== 0 || entry.locked || this.isList()) return;
    this.pressed = { entry, event };
  }

  protected drag(event: PointerEvent): void {
    if (this.pressed) this.lift(event);
    const lifted = this.lifted();
    if (lifted?.grip === undefined) return;
    const { column, minutes } = this.placeAt(event);
    const wanted = minutes - lifted.grip;
    this.lifted.set({
      ...lifted,
      ...(lifted.pulls === 'end'
        ? endAt(lifted, this.day(), wanted)
        : moveTo({ ...lifted, column }, this.day(), wanted)),
    });
  }

  protected drop(): void {
    this.pressed = undefined;
    const lifted = this.lifted();
    if (!lifted) return;
    this.lifted.set(undefined);
    const { id, column, start, end } = lifted;
    const before = this.entries().find((entry) => entry.id === id);
    const isSame =
      before?.column === column && before.start === start && before.end === end;
    if (!isSame) this.moved.emit({ id, column, start, end });
  }

  protected choose(entry: T): void {
    // Letting go after a drag is a click for the browser.
    if (!this.wasDragged && !this.lifted()) this.chosen.emit(entry);
    this.wasDragged = false;
  }

  protected type(event: KeyboardEvent, entry: T): void {
    const lifted = this.lifted();
    if (event.key === ' ') {
      event.preventDefault();
      if (lifted) this.drop();
      else if (!entry.locked)
        this.lifted.set({ ...timeOf(entry), pulls: 'all' });
    } else if (lifted && event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      this.lifted.set(undefined);
    } else if (lifted) {
      const next = this.afterKey(lifted, event);
      if (!next) return;
      event.preventDefault();
      this.lifted.set({ ...lifted, ...next });
    } else {
      return;
    }
    this.refocus(entry.id);
  }

  /** Leaving the entry with Tab is putting it down, too. */
  protected leave(): void {
    const isByKey = this.lifted()?.grip === undefined;
    if (isByKey && !this.refocusing) this.drop();
  }

  protected pick(event: MouseEvent, column: string): void {
    if (event.target !== event.currentTarget || this.isList()) return;
    const { minutes } = this.placeAt(event);
    const start = Math.floor(minutes / this.step()) * this.step();
    this.picked.emit({ column, start });
  }

  private afterKey(
    lifted: Lifted,
    { key, shiftKey }: KeyboardEvent,
  ): SchedulerTime | undefined {
    const step = this.step();
    const down = key === 'ArrowDown' ? step : key === 'ArrowUp' ? -step : 0;
    if (down && shiftKey) return endAt(lifted, this.day(), lifted.end + down);
    if (down) return moveTo(lifted, this.day(), lifted.start + down);
    const right = key === 'ArrowRight' ? 1 : key === 'ArrowLeft' ? -1 : 0;
    if (!right) return undefined;
    const all = this.columns();
    const across = this.host.closest('[dir=rtl]') ? -right : right;
    const at = all.findIndex(({ id }) => id === lifted.column) + across;
    const { start, end } = lifted;
    return { column: all[at]?.id ?? lifted.column, start, end };
  }

  /** Only once the pointer moves, so a press still opens the entry. */
  private lift(event: PointerEvent): void {
    if (!this.pressed) return;
    const { entry, event: down } = this.pressed;
    const moved = Math.hypot(
      event.clientX - down.clientX,
      event.clientY - down.clientY,
    );
    if (moved < STILL) return;
    this.pressed = undefined;
    this.wasDragged = true;
    const pulls = (down.target as Element).closest('.edge') ? 'end' : 'all';
    const from = pulls === 'end' ? entry.end : entry.start;
    this.lifted.set({
      ...timeOf(entry),
      pulls,
      grip: this.placeAt(down).minutes - from,
    });
    // The board keeps the pointer, because entries move around in the page.
    this.host.setPointerCapture?.(event.pointerId);
  }

  private placeAt({ clientX, clientY }: MouseEvent) {
    const all = [...this.host.querySelectorAll<HTMLElement>('.lanes')];
    const boxes = all.map((lanes) => lanes.getBoundingClientRect());
    const distance = ({ left, right }: DOMRect) =>
      Math.max(left - clientX, clientX - right, 0);
    const nearest = boxes.reduce(
      (best, box, index) =>
        distance(box) < distance(boxes[best]) ? index : best,
      0,
    );
    const { top, height } = boxes[nearest];
    const share = (clientY - top) / (height || 1);
    return {
      column: this.columns()[nearest].id,
      minutes: this.from() + share * (this.to() - this.from()),
    };
  }

  /** Without the room for columns, places say nothing about the time. */
  private isList(): boolean {
    const [entry] = this.host.querySelectorAll('.lanes li');
    return !!entry && getComputedStyle(entry).position === 'static';
  }

  /** An entry that moves to another column loses the focus. */
  private refocus(id: string): void {
    this.refocusing = true;
    afterNextRender(
      () => {
        [...this.host.querySelectorAll<HTMLElement>('[data-entry]')]
          .find(({ dataset }) => dataset['entry'] === id)
          ?.focus();
        this.refocusing = false;
      },
      { injector: this.injector },
    );
  }
}

const timeOf = ({ id, column, start, end }: SchedulerMove): SchedulerMove => ({
  id,
  column,
  start,
  end,
});
