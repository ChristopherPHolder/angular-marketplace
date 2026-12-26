import { Component, booleanAttribute, computed, input } from '@angular/core';
import { KindCell } from '@marketplace/core/kinds/ui';
import {
  Kind,
  Thing,
  aroundOf,
  firstPicture,
  isKnown,
  pictureField,
  valueOf,
} from '@marketplace/core/kinds/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';

/** The first cell of a row: enough to know which one it is without opening it. */
@Component({
  selector: 'core-kind-item',
  imports: [Icon, Image, KindCell, MarketLink, TextPipe],
  templateUrl: './kind-item.html',
  styleUrl: './kind-item.scss',
})
export class KindItem<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly one = input.required<T>();
  readonly link = input<string>();
  readonly isMine = input(false, { transform: booleanAttribute });

  protected readonly pictured = computed(() => pictureField(this.kind()));
  protected readonly picture = computed(() =>
    firstPicture(this.one(), this.pictured()),
  );
  /** Who and what it is about. */
  protected readonly around = computed(() =>
    aroundOf(this.kind(), this.isMine()).filter(({ name, nameField }) =>
      isKnown(valueOf(this.one(), nameField ?? name)),
    ),
  );
  protected readonly words = computed(() => {
    const { words } = this.kind().look;
    return (
      words && {
        said: valueOf(this.one(), words.name) as string | undefined,
        missing: words.missing,
      }
    );
  });
}
