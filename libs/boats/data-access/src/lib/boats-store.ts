import { Injectable, signal } from '@angular/core';

export interface Boat {
  readonly id: string;
  readonly name: string;
  readonly lengthFt: number;
  readonly price: number;
}

/** Boats for sale. Placeholder data until there is a backend. */
@Injectable({ providedIn: 'root' })
export class BoatsStore {
  readonly listings = signal<readonly Boat[]>([
    { id: 'boat-1', name: 'Blue Heron', lengthFt: 22, price: 18000 },
    { id: 'boat-2', name: 'Sea Lark', lengthFt: 34, price: 42500 },
  ]).asReadonly();
}
