import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
  output,
  resource,
} from '@angular/core';
import { Authentication } from '@marketplace/core/authentication/data-access';
import { TryPerson } from '@marketplace/core/authentication/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';

/** What each of them is there for, by their role. */
const PURPOSES: Readonly<Record<string, string>> = {
  buyer: 'Buys, books and bids',
  seller: 'Sells, and sees how it goes',
  staff: 'Runs the markets',
};

/** Somebody to be, for whoever tries the demo. A real market has none, and then this isn't there. */
@Component({
  selector: 'account-sign-in-page-people',
  imports: [Button, TextPipe],
  template: `@if (people().length) {
    <h2>{{ 'Only looking around?' | text }}</h2>
    <p>{{ 'Sign in as one of these. Everything here is made up.' | text }}</p>
    <ul>
      @for (person of people(); track person.email) {
        <li>
          <button
            dsButton
            wide
            variant="secondary"
            type="button"
            [disabled]="busy()"
            (click)="chosen.emit(person)"
          >
            {{ person.name }}
          </button>
          <span>{{ person.purpose | text }}</span>
        </li>
      }
    </ul>
  }`,
  styleUrl: './sign-in-page-people.scss',
})
export class SignInPagePeople {
  private readonly authentication = inject(Authentication);

  readonly busy = input(false, { transform: booleanAttribute });
  readonly chosen = output<TryPerson>();

  private readonly found = resource({
    id: 'people-to-try',
    loader: () => this.authentication.peopleToTry(),
  });
  protected readonly people = computed(() =>
    (this.found.hasValue() ? this.found.value() : []).map((person) => ({
      ...person,
      purpose: PURPOSES[person.role] ?? person.role,
    })),
  );
}
