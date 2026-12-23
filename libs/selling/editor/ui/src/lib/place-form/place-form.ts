import { Component, computed, input, output, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FoundPlace } from '@marketplace/core/maps/util';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import { ListingLocation } from '@marketplace/entities/listing/model';

/** The town it is in. Nobody but the buyer ever learns the street. */
@Component({
  selector: 'selling-place-form',
  imports: [Button, FormField, Icon, Input, TextPipe],
  template: `@if (place(); as here) {
      <p>
        <ds-icon name="map-pin" />
        <strong>{{ here.city }}</strong>
      </p>
    }
    <ds-form-field
      [label]="'Town' | text"
      [help]="
        'Buyers see the town, never your street. That comes after they paid.'
          | text
      "
    >
      <input
        dsInput
        type="search"
        autocomplete="address-level2"
        [value]="search()"
        (valueChange)="look($event)"
      />
    </ds-form-field>
    @if (isDown()) {
      <p role="alert">
        {{ 'We can’t look up towns right now. Try it again later.' | text }}
      </p>
    } @else if (found() && search()) {
      <ul [attr.aria-label]="'Towns' | text">
        @for (one of found(); track one.id) {
          <li>
            <button
              dsButton
              variant="secondary"
              size="small"
              type="button"
              (click)="choose(one)"
            >
              {{ one.label }}
            </button>
          </li>
        } @empty {
          <li role="status">{{ 'We don’t know this town' | text }}</li>
        }
      </ul>
    }`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 3);
      max-inline-size: 28rem;
    }
    p {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
      margin: 0;
    }
    ul {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
      margin: 0;
      padding: 0;
      list-style: none;
    }
  `,
})
export class PlaceForm {
  readonly location = input<ListingLocation>();
  /** What the map found for the search. Nothing yet while it looks. */
  readonly found = input<readonly FoundPlace[]>();
  readonly isDown = input(false);
  readonly searched = output<string>();
  readonly changed = output<ListingLocation>();

  protected readonly search = signal('');
  protected readonly place = computed(() => {
    const location = this.location();
    return location?.city ? location : undefined;
  });

  protected look(text: string): void {
    this.search.set(text);
    this.searched.emit(text);
  }

  protected choose({ label, coordinates }: FoundPlace): void {
    const [city, ...rest] = label.split(',').map((part) => part.trim());
    this.changed.emit({
      city,
      country: rest.at(-1) ?? this.location()?.country ?? '',
      coordinates,
    });
    this.look('');
  }
}
