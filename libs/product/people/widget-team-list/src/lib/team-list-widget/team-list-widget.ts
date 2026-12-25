import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { PeopleStore } from '@marketplace/product/people/data-access';
import { TeamListOptions, readTeamListOptions } from '../team-list-options';
import { TeamListRecord } from '../team-list-record';
import { TeamListRows } from '../team-list-rows/team-list-rows';

/** The people behind the offer. */
@Component({
  selector: 'product-team-list-widget',
  imports: [TeamListRows, WidgetFrame],
  templateUrl: './team-list-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class TeamListWidget {
  private readonly widget = injectWidget<TeamListOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PeopleStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'rows';
  protected readonly options = readTeamListOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly rows = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([who = '', role = '', since = '']): TeamListRecord => ({
            who,
            role,
            since: Number(since),
          }),
        )
      : [],
  );
}
