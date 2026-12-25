import { NgComponentOutlet } from '@angular/common';
import { Component, booleanAttribute, computed, input } from '@angular/core';
import { KindViews, Thing } from '@marketplace/core/kinds/util';
import {
  Arrangement,
  ArrangementName,
  Each,
} from '@marketplace/core/layout/ui';
import { KindCard } from '../kind-card/kind-card';
import { KindRow } from '../kind-row/kind-row';
import { KindTile } from '../kind-tile/kind-tile';

/** Several of a kind in one of the usual arrangements, with a view that fits it. */
@Component({
  selector: 'core-kind-collection',
  imports: [Arrangement, Each, KindCard, KindRow, KindTile, NgComponentOutlet],
  templateUrl: './kind-collection.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class KindCollection<T extends Thing> {
  readonly views = input.required<KindViews<T>>();
  readonly all = input.required<readonly T[]>();
  /** What they are together, for people who can't see them. */
  readonly label = input.required<string>();
  /** The page about one, without its id. */
  readonly link = input<string>();
  readonly like = input<ArrangementName>('grid');
  /** Rows for a list, tiles for a few that are only on the side. */
  readonly view = input<'card' | 'row' | 'tile'>('card');
  /** For a fixed number of them, see `<core-arrangement even>`. */
  readonly even = input(false, { transform: booleanAttribute });

  protected readonly kind = computed(() => this.views().kind);
  /** For kinds with cards of their own. */
  protected readonly inputs = computed(() => ({
    all: this.all(),
    label: this.label(),
    link: this.link(),
    like: this.like(),
    even: this.even(),
  }));

  protected linkTo({ id }: T): string | undefined {
    const link = this.link();
    return link && `${link}/${id}`;
  }
}
