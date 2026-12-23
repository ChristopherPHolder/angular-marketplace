import { Service, inject, signal } from '@angular/core';
import { Actions } from '@marketplace/core/actions/util';
import { WidgetPlacement } from '@marketplace/core/configuration/util';

/**
 * Lets people choose a widget, and what it shows, wherever they build something:
 *
 * ```ts
 * const placement = await this.widgets.ask(current);
 * ```
 *
 * Only an area that knows every widget can answer, and not every market has it.
 * Offer it only while `isThere`.
 */
@Service()
export class WidgetChoice {
  private readonly actions = inject(Actions);
  private readonly current = signal<WidgetPlacement | undefined>(undefined);
  private chosen: WidgetPlacement | undefined;

  /** The one that is there already, to change it. */
  readonly start = this.current.asReadonly();

  isThere(): boolean {
    return this.actions.isAvailable('widget.pick');
  }

  /** Nothing when somebody changes their mind. */
  async ask(start?: WidgetPlacement): Promise<WidgetPlacement | undefined> {
    this.current.set(start);
    this.chosen = undefined;
    await this.actions.run({ name: 'widget.pick' });
    return this.chosen;
  }

  answer(placement: WidgetPlacement): void {
    this.chosen = placement;
  }
}
