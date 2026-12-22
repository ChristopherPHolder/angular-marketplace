import { Component, inject, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import { Listing } from '@marketplace/entities/listing/model';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { DistanceAnswer } from '../distance-answer';
import { DistanceOptions } from '../distance-options';

/** With a few examples below the field, for who doesn’t know what to type. */
@Component({
  selector: 'listing-distance-examples',
  imports: [Button, Icon, Input, TextPipe],
  templateUrl: './distance-examples.html',
  styles: `
    label {
      display: block;
      margin-block-end: calc(var(--space) * 2);
    }
    .line {
      display: flex;
      gap: calc(var(--space) * 2);
    }
    input {
      flex: 1;
      min-inline-size: 0;
    }
    .examples {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
      margin: calc(var(--space) * 2) 0 0;
      color: var(--color-text-muted);
    }
    .examples button {
      padding: 0;
      border: 0;
      background: none;
      color: var(--color-primary);
      font: inherit;
      text-decoration: underline;
      cursor: pointer;
    }
    .answer {
      display: flex;
      gap: calc(var(--space) * 2);
      margin: calc(var(--space) * 3) 0 0;
    }
    .answer ds-icon {
      flex: none;
      color: var(--color-warning);
    }
    .good ds-icon {
      color: var(--color-success);
    }
  `,
})
export class DistanceExamples {
  readonly options = input.required<DistanceOptions>();
  readonly listing = input.required<Listing>();
  readonly answer = input.required<DistanceAnswer | undefined>();
  readonly asked = output<string>();

  protected readonly id = inject(UniqueIds).next('listing-distance');
}
