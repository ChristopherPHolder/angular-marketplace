import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { canSellThisWay } from '@marketplace/core/selling/util';
import { Alert } from '@marketplace/design-system/alert';
import { Icon } from '@marketplace/design-system/icon';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { SellingRulesStore } from '@marketplace/studio/selling-rules/data-access';

/** Every kind of listing, and how it can be sold. */
@Component({
  selector: 'studio-kinds-and-ways-widget',
  imports: [Alert, Icon, Table, TableContainer, TextPipe],
  templateUrl: './kinds-and-ways-widget.html',
  styleUrl: './kinds-and-ways-widget.scss',
})
export class KindsAndWaysWidget {
  protected readonly store = inject(SellingRulesStore);
  protected readonly ways = computed(() =>
    this.store.ways().filter(({ isOpen }) => isOpen),
  );
  protected readonly rows = computed(() =>
    this.store.kinds().map(({ name, label }) => ({
      name,
      label,
      can: this.ways().map((way) =>
        canSellThisWay(this.store.rules(), way.name, name),
      ),
    })),
  );
  protected readonly stuck = computed(() =>
    this.rows()
      .filter(({ can }) => !can.includes(true))
      .map(({ label }) => label),
  );
}
