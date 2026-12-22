import {
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { CARRYING, Carrying, Handle, Place } from './carrying';
import { follows, inOrder, nearestTo } from './nearest';

export interface Dropped<Item, To> {
  readonly item: Item;
  readonly place: To;
}

interface Point {
  readonly x: number;
  readonly y: number;
}

interface Carried {
  readonly handle: Handle;
  /** Missing when a keyboard carries it. */
  readonly at?: Point;
}

/** A finger that only touches a handle doesn't take it along. */
const STEADY = 4;
/** So close to the edge, what is around it scrolls. */
const EDGE = 60;

/**
 * Where things are taken from one place to another, whatever is in between.
 * Drag a handle, or press Space on it, choose a place with the arrow keys and
 * press Space again. Escape leaves it where it was. For one list to put in
 * order, take a drag list.
 *
 * ```html
 * <ds-drop-area [accepts]="fits" [announce]="say" (dropped)="move($event)">
 *   <ds-drop-place [place]="0" name="Before the gallery" />
 *   <button dsDragHandle="gallery" dsDragHandleName="Gallery">…</button>
 *   <ds-drop-place [place]="1" name="After the gallery" />
 * </ds-drop-area>
 * ```
 */
@Component({
  selector: 'ds-drop-area',
  templateUrl: './drop-area.html',
  styleUrl: './drop-area.scss',
  providers: [{ provide: CARRYING, useExisting: DropArea }],
  host: {
    '[class.carrying]': 'carried() !== undefined',
    '(pointermove)': 'move($event)',
    '(pointerup)': 'drop()',
    '(pointercancel)': 'cancel()',
    '(document:keydown.escape)': 'giveUp($event)',
  },
})
export class DropArea<Item, To> implements Carrying {
  /** Places where something wouldn't change anything are best left out. */
  readonly accepts = input.required<(item: Item, place: To) => boolean>();
  /** Read out: what is carried, and where it would go. No place yet at first. */
  readonly announce =
    input.required<(item: string, place?: string) => string>();
  /** How to use a handle with a keyboard, read out after its name. */
  readonly help = input<string>();

  /** Once, when something is put down somewhere else. */
  readonly dropped = output<Dropped<Item, To>>();

  private readonly id = inject(UniqueIds).next('ds-drop-area');
  private readonly host =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly injector = inject(Injector);
  private readonly handles = new Set<Handle>();
  private readonly places = new Set<Place>();
  private pressed?: { readonly handle: Handle; readonly at: Point };
  private refocusing = false;

  protected readonly carried = signal<Carried | undefined>(undefined);
  protected readonly over = signal<Place | undefined>(undefined);
  protected readonly announcement = computed(() => {
    const carried = this.carried();
    if (!carried) return '';
    return this.announce()(carried.handle.name(), this.over()?.name());
  });
  readonly helpId = computed(() => (this.help() ? this.id : null));

  addHandle(handle: Handle): () => void {
    this.handles.add(handle);
    return () => this.handles.delete(handle);
  }

  addPlace(place: Place): () => void {
    this.places.add(place);
    return () => {
      this.places.delete(place);
      this.over.update((over) => (over === place ? undefined : over));
    };
  }

  isCarried(handle: Handle): boolean {
    return this.carried()?.handle === handle;
  }

  isOpen(place: Place): boolean {
    const item = this.carried()?.handle.item();
    return (
      item !== undefined && this.accepts()(item as Item, place.place() as To)
    );
  }

  isOver(place: Place): boolean {
    return this.over() === place;
  }

  grab(event: PointerEvent, handle: Handle): void {
    if (event.button !== 0) return;
    this.pressed = { handle, at: { x: event.clientX, y: event.clientY } };
    // The area keeps the pointer, because things move around in the page.
    this.host.setPointerCapture?.(event.pointerId);
  }

  toggle(handle: Handle): void {
    if (this.carried()) this.drop();
    else this.carried.set({ handle });
  }

  step(event: Event, by: 1 | -1): void {
    const carried = this.carried();
    if (!carried) return;
    event.preventDefault();
    const open = this.openPlaces();
    const before = open.filter(({ element }) =>
      follows(carried.handle.element, element),
    ).length;
    const over = this.over();
    const next = over ? open.indexOf(over) + by : before - (by === 1 ? 0 : 1);
    this.over.set(open[Math.max(0, Math.min(open.length - 1, next))]);
    this.over()?.element.scrollIntoView?.({ block: 'nearest' });
  }

  /** Leaving the handle with Tab changes nothing. */
  leave(): void {
    if (this.carried() && !this.carried()?.at && !this.refocusing) {
      this.cancel();
    }
  }

  protected move(event: PointerEvent): void {
    if (!this.pressed) return;
    const at = { x: event.clientX, y: event.clientY };
    const { handle, at: start } = this.pressed;
    const isSteady = Math.hypot(at.x - start.x, at.y - start.y) < STEADY;
    if (!this.carried() && isSteady) return;
    this.carried.set({ handle, at });
    this.over.set(nearestTo(this.openPlaces(), at));
    this.scrollAtEdge(at.y);
  }

  protected drop(): void {
    const carried = this.carried();
    const over = this.over();
    this.cancel();
    if (!carried || !over) return;
    const name = carried.handle.name();
    const { left, top } = over.element.getBoundingClientRect();
    this.dropped.emit({
      item: carried.handle.item() as Item,
      place: over.place() as To,
    });
    this.refocus(name, { x: left, y: top });
  }

  protected cancel(): void {
    this.pressed = undefined;
    this.carried.set(undefined);
    this.over.set(undefined);
  }

  protected giveUp(event: Event): void {
    if (!this.carried()) return;
    // The key is used up: a dialog around the area stays open.
    event.preventDefault();
    this.cancel();
  }

  private openPlaces(): readonly Place[] {
    return inOrder(this.places).filter((place) => this.isOpen(place));
  }

  /** What moved is drawn anew in its new place, without the focus. */
  private refocus(name: string, at: Point): void {
    this.refocusing = true;
    afterNextRender(
      () => {
        const same = [...this.handles].filter((one) => one.name() === name);
        nearestTo(same, at)?.element.focus();
        this.refocusing = false;
      },
      { injector: this.injector },
    );
  }

  private scrollAtEdge(y: number): void {
    const by = y < EDGE ? -EDGE / 4 : y > innerHeight - EDGE ? EDGE / 4 : 0;
    if (by) scrollerOf(this.host)?.scrollBy?.(0, by);
  }
}

/** What moves when somebody turns the wheel over it. */
function scrollerOf(element: HTMLElement): Element | null {
  for (let at = element.parentElement; at; at = at.parentElement) {
    const scrolls = /auto|scroll/.test(getComputedStyle(at).overflowY);
    if (scrolls && at.scrollHeight > at.clientHeight) return at;
  }
  return document.scrollingElement;
}
