import { InjectionToken, Signal } from '@angular/core';

/** A button that takes something along. */
export interface Handle {
  readonly element: HTMLElement;
  item(): unknown;
  name(): string;
}

/** Somewhere it can be put down. */
export interface Place {
  readonly element: HTMLElement;
  place(): unknown;
  name(): string;
}

/** What handles and places know about the area around them. */
export interface Carrying {
  readonly helpId: Signal<string | null>;
  isCarried(handle: Handle): boolean;
  /** Something is on its way, and it fits here. */
  isOpen(place: Place): boolean;
  isOver(place: Place): boolean;
  addHandle(handle: Handle): () => void;
  addPlace(place: Place): () => void;
  grab(event: PointerEvent, handle: Handle): void;
  /** A press of a key, or of a screen reader. */
  toggle(handle: Handle): void;
  step(event: Event, by: 1 | -1): void;
  leave(): void;
}

export const CARRYING = new InjectionToken<Carrying>('Carrying');
