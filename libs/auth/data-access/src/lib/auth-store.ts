import { computed, Injectable, signal } from '@angular/core';

export interface User {
  readonly name: string;
}

/** The signed-in user. Placeholder: kept in memory, no API behind it. */
@Injectable({ providedIn: 'root' })
export class AuthStore {
  private readonly state = signal<User | null>(null);

  readonly user = this.state.asReadonly();
  readonly signedIn = computed(() => this.state() !== null);

  signIn(user: User): void {
    this.state.set(user);
  }

  signOut(): void {
    this.state.set(null);
  }
}
