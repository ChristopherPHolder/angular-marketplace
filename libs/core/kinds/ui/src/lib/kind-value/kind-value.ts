import { Component, computed, input } from '@angular/core';
import {
  KindField,
  Thing,
  choiceOf,
  valueOf,
} from '@marketplace/core/kinds/util';
import {
  AgoPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import { Rating } from '@marketplace/design-system/rating';
import { KindValuePipe } from '../kind-value-pipe';

/** What stands in a field, drawn where that says it faster: stars, a badge or a tick. */
@Component({
  selector: 'core-kind-value',
  imports: [AgoPipe, Badge, Icon, KindValuePipe, NumberPipe, Rating, TextPipe],
  templateUrl: './kind-value.html',
  styleUrl: './kind-value.scss',
})
export class KindValue {
  readonly one = input.required<Thing>();
  readonly field = input.required<KindField>();

  readonly unit = input<'long' | 'short'>('long');

  protected readonly value = computed(() =>
    valueOf(this.one(), this.field().name),
  );
  protected readonly choice = computed(() =>
    choiceOf(this.field(), this.value()),
  );
}
