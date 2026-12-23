import { Component, computed, inject, input, signal } from '@angular/core';
import {
  PersonalStore,
  personalSetting,
} from '@marketplace/core/configuration/util';
import {
  PagePlan,
  arrangeable,
  labelOf,
  moved,
  readOwnLayout,
} from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';

/**
 * Lets somebody hide, reorder and keep arrangements of the widgets of a page.
 * What they choose is theirs, and on a signed-in account follows them.
 */
@Component({
  selector: 'core-arrange-page',
  imports: [Button, TextPipe],
  templateUrl: './arrange-page.html',
  styleUrl: './arrange-page.css',
})
export class ArrangePage {
  private readonly store = inject(PersonalStore);

  /** Such as `selling-overview`. */
  readonly page = input.required<string>();
  /** The page as the market has it, before anything of theirs. */
  readonly plan = input.required<PagePlan>();

  protected readonly isOpen = signal(false);
  protected readonly name = signal('');
  private readonly setting = personalSetting(
    this.store,
    () => `layout:${this.page()}`,
    readOwnLayout,
  );
  protected readonly own = computed(() => this.setting());

  private readonly names = computed(() => arrangeable(this.plan(), this.own()));
  protected readonly widgets = computed(() =>
    this.names().map((widget) => ({
      widget,
      label: labelOf({ widget }),
      isShown: !this.own().hidden.includes(widget),
    })),
  );

  protected show(widget: string, isShown: boolean): void {
    const hidden = this.own().hidden.filter((one) => one !== widget);
    this.setting.change({ hidden: isShown ? hidden : [...hidden, widget] });
  }

  protected move(widget: string, by: number): void {
    this.setting.change({ order: moved(this.names(), widget, by) });
  }

  protected keep(event: Event): void {
    event.preventDefault();
    const name = this.name().trim();
    if (!name) return;
    const { hidden, saved } = this.own();
    this.setting.change({
      saved: [
        ...saved.filter((one) => one.name !== name),
        { name, hidden, order: this.names() },
      ],
    });
    this.name.set('');
  }

  protected use(name: string): void {
    const found = this.own().saved.find((one) => one.name === name);
    if (found) {
      this.setting.change({ hidden: found.hidden, order: found.order });
    }
  }

  protected forget(name: string): void {
    this.setting.change({
      saved: this.own().saved.filter((one) => one.name !== name),
    });
  }

  protected reset(): void {
    const { saved } = this.own();
    this.setting.reset();
    if (saved.length) this.setting.change({ saved });
  }
}
