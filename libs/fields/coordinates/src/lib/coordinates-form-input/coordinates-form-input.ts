import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import { Coordinates } from '@marketplace/toolkit/geometry';
import { parseCoordinates, readCoordinates } from '../coordinates';

/** Coordinates in the sell form. */
@Component({
  selector: 'field-coordinates-form-input',
  imports: [Button, Icon, Input, TextPipe],
  templateUrl: './coordinates-form-input.html',
  styles: `
    :host {
      display: block;
    }
    p {
      margin: var(--space) 0 0;
      color: var(--color-danger);
    }
  `,
})
export class CoordinatesFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Coordinates | undefined, unknown>(undefined, {
    transform: readCoordinates,
  });
  readonly valueChange = output<Coordinates | undefined>();

  /** Stays as it was typed for as long as it means the same. */
  protected readonly typed = linkedSignal<Coordinates | undefined, string>({
    source: this.value,
    computation: (value, previous) =>
      previous &&
      JSON.stringify(parseCoordinates(previous.value)) === JSON.stringify(value)
        ? previous.value
        : value === undefined
          ? ''
          : `${value.latitude}, ${value.longitude}`,
  });
  protected readonly left = signal(false);
  protected readonly isWrong = computed(
    () =>
      this.left() &&
      this.typed().trim() !== '' &&
      parseCoordinates(this.typed()) === undefined,
  );

  protected readonly isLooking = signal(false);
  protected readonly isLost = signal(false);

  protected useHere(): void {
    this.isLooking.set(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        this.isLooking.set(false);
        this.isLost.set(false);
        // Four decimals are about ten meters, and more is nobody's business.
        this.type(
          `${coords.latitude.toFixed(4)}, ${coords.longitude.toFixed(4)}`,
        );
      },
      () => {
        this.isLooking.set(false);
        this.isLost.set(true);
      },
    );
  }

  protected type(text: string): void {
    this.left.set(false);
    this.typed.set(text);
    this.valueChange.emit(parseCoordinates(text));
  }
}
