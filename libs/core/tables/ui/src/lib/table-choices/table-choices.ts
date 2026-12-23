import { Component, computed, inject, input, signal } from '@angular/core';
import {
  PersonalStore,
  personalSetting,
} from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  ListState,
  TableColumn,
  changeToView,
  orderedColumns,
  readTableChoices,
} from '@marketplace/core/tables/util';
import { Button } from '@marketplace/design-system/button';

/** Which columns somebody wants, and the searches they keep, for one table. */
@Component({
  selector: 'core-table-choices',
  imports: [Button, TextPipe],
  templateUrl: './table-choices.html',
  styleUrl: './table-choices.scss',
})
export class TableChoicesPanel<T> {
  private readonly store = inject(PersonalStore);

  /** Such as `orders`. */
  readonly table = input.required<string>();
  readonly columns = input.required<readonly TableColumn<T>[]>();
  readonly state = input.required<ListState>();

  protected readonly isOpen = signal(false);
  protected readonly name = signal('');
  private readonly setting = personalSetting(
    this.store,
    () => `table:${this.table()}`,
    readTableChoices,
  );
  protected readonly views = computed(() => this.setting().views);
  protected readonly entries = computed(() =>
    orderedColumns(this.columns(), this.setting()).map(({ key, label }) => ({
      key,
      label,
      isShown: !this.setting().hidden.includes(key),
    })),
  );

  protected show(key: string, isShown: boolean): void {
    const hidden = this.setting().hidden.filter((one) => one !== key);
    this.setting.change({ hidden: isShown ? hidden : [...hidden, key] });
  }

  protected move(index: number, by: number): void {
    const order = this.entries().map(({ key }) => key);
    const [key] = order.splice(index, 1);
    order.splice(index + by, 0, key);
    this.setting.change({ order });
  }

  protected keep(event: Event): void {
    event.preventDefault();
    const name = this.name().trim();
    if (!name) return;
    const state = this.state();
    const view = {
      name,
      text: state.text(),
      sort: state.sort(),
      filters: state.filters(),
    };
    this.setting.change({
      views: [...this.views().filter((one) => one.name !== name), view],
    });
    this.name.set('');
  }

  protected use(name: string): void {
    const view = this.views().find((one) => one.name === name);
    if (view) this.state().show(changeToView(this.state(), view));
  }

  protected forget(name: string): void {
    this.setting.change({
      views: this.views().filter((one) => one.name !== name),
    });
  }
}
