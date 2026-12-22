import { Injectable, signal } from '@angular/core';

export interface Horse {
  readonly id: string;
  readonly name: string;
  readonly heightCm: number;
  readonly price: number;
}

/** Horses for sale. Placeholder data until there is a backend. */
@Injectable({ providedIn: 'root' })
export class HorsesStore {
  readonly listings = signal<readonly Horse[]>([
    { id: 'horse-1', name: 'Comet', heightCm: 168, price: 18000 },
    { id: 'horse-2', name: 'Juniper', heightCm: 172, price: 42500 },
  ]).asReadonly();
}
