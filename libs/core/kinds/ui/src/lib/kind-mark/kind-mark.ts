import { Component, computed, input } from '@angular/core';
import {
  Kind,
  Thing,
  fieldNamed,
  firstPicture,
} from '@marketplace/core/kinds/util';
import { Avatar } from '@marketplace/design-system/avatar';
import { Icon } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';

/** A small picture that stands for one, or the icon of its kind. */
@Component({
  selector: 'core-kind-mark',
  imports: [Avatar, Icon, Image],
  templateUrl: './kind-mark.html',
  styleUrl: './kind-mark.scss',
})
export class KindMark<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly one = input.required<T>();

  readonly size = input<'small' | 'medium' | 'large'>('medium');

  protected readonly picture = computed(() => {
    const { avatar, image } = this.kind().look;
    return firstPicture(this.one(), fieldNamed(this.kind(), avatar ?? image));
  });
}
