import { Component, computed, input, signal } from '@angular/core';
import {
  Kind,
  Thing,
  firstPicture,
  pictureField,
} from '@marketplace/core/kinds/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { KindName } from '../kind-name/kind-name';
import { ThingsPipe } from '../things-pipe';

/** By their pictures, large enough to recognise. */
@Component({
  selector: 'core-kind-wall',
  imports: [KindName, TextPipe, ThingsPipe],
  templateUrl: './kind-wall.html',
  styleUrl: './kind-wall.scss',
})
export class KindWall<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly all = input.required<readonly T[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() => {
    const field = pictureField(this.kind());
    return this.all().flatMap((one) => {
      const picture = firstPicture(one, field);
      return picture ? [{ one, picture }] : [];
    });
  });
}
