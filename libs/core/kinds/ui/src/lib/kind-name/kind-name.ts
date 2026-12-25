import { Component, input } from '@angular/core';
import { Kind, Thing } from '@marketplace/core/kinds/util';
import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name, and the way to it where there is one. */
@Component({
  selector: 'core-kind-name',
  imports: [MarketLink],
  templateUrl: './kind-name.html',
  styleUrl: './kind-name.scss',
})
export class KindName<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly one = input.required<T>();

  /** The page about one of them, without the id. */
  readonly link = input<string>();
}
