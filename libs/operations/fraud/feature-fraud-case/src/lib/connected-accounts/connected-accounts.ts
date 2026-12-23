import { Component, computed, inject, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import {
  Canvas,
  CanvasLink,
  CanvasLinks,
} from '@marketplace/design-system/canvas';
import { Icon, IconName } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import {
  Connections,
  SharedKind,
  layOut,
} from '@marketplace/operations/fraud/util';

const ICONS: Readonly<Record<SharedKind, IconName>> = {
  means: 'credit-card',
  address: 'map-pin',
  phone: 'phone',
};

/**
 * Who uses the same card, address or number, as a picture and in words. The
 * words say everything, so nobody has to find their way around the picture.
 */
@Component({
  selector: 'operations-connected-accounts',
  imports: [Canvas, CanvasLink, CanvasLinks, Icon, Link, MarketLink, TextPipe],
  templateUrl: './connected-accounts.html',
  styleUrl: './connected-accounts.scss',
})
export class ConnectedAccounts {
  /** The first account is the one it is about. */
  readonly connections = input.required<Connections>();

  private readonly texts = inject(Texts);
  protected readonly icons = ICONS;
  protected readonly labels = computed(() => ({
    zoomIn: this.texts.text('Closer'),
    zoomOut: this.texts.text('Further away'),
    fit: this.texts.text('Show everything'),
  }));

  protected readonly placed = computed(() => layOut(this.connections()));
  protected readonly accounts = computed(() =>
    this.connections().accounts.map((account, index) => ({
      ...account,
      isMiddle: !index,
      at: this.placed().nodes.get(account.id),
    })),
  );
  protected readonly things = computed(() => {
    const { things, links, accounts } = this.connections();
    return things.map((thing) => ({
      ...thing,
      at: this.placed().nodes.get(thing.id),
      sharedBy: accounts.filter(({ id }) =>
        links.some(
          (link) => link.thingId === thing.id && link.accountId === id,
        ),
      ),
    }));
  });
}
