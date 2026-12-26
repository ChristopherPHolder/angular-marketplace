import { Component, computed, input } from '@angular/core';
import { Kind, Thing } from '@marketplace/core/kinds/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import { KindMark } from '../kind-mark/kind-mark';

/** Where it stands, in a word and a color. What has no status says its name. */
@Component({
  selector: 'core-kind-label',
  imports: [Badge, Icon, KindMark, MarketLink, TextPipe],
  templateUrl: './kind-label.html',
  styleUrl: './kind-label.scss',
})
export class KindLabel<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly one = input.required<T>();

  /** The page about it, within the market. */
  readonly link = input<string>();

  protected readonly status = computed(() =>
    this.kind().statuses?.find(({ value }) => value === this.one().status),
  );
}
