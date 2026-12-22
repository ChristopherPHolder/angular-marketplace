import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  Injector,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { LayoutItem, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { ACCORDION_DEFAULTS, readAccordionOptions } from '../accordion-options';

/**
 * Names that open what is below them, in one or two columns. In a narrow place the name
 * of an open part stays at the top while its text scrolls by.
 */
@Component({
  selector: 'layout-accordion',
  imports: [NgTemplateOutlet, Only, TextPipe],
  templateUrl: './accordion.html',
  styleUrl: './accordion.scss',
})
export class Accordion {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input(ACCORDION_DEFAULTS, {
    transform: readAccordionOptions,
  });

  private readonly injector = inject(Injector);
  /** Until someone opens or closes a part, the market decides. */
  private readonly touched = signal<readonly string[] | undefined>(undefined);
  protected readonly open = computed(() => {
    const first = this.options().openFirst
      ? firstOnEachScreen(this.items())
      : [];
    return this.touched() ?? first;
  });
  protected readonly areAllOpen = computed(() =>
    this.items().every(({ id }) => this.open().includes(id)),
  );
  /** Split in two halves, so a part that opens doesn't move the other column. */
  protected readonly columns = computed(() => {
    const items = this.items();
    const half = Math.ceil(items.length / this.options().columns);
    return [items.slice(0, half), items.slice(half)].filter(
      (column) => column.length,
    );
  });

  protected toggle(id: string, heading: HTMLElement): void {
    if (this.open().includes(id)) {
      this.touched.set(this.open().filter((other) => other !== id));
    } else {
      this.show(id);
    }
    // Closing the part above moves everything up, maybe off the screen.
    afterNextRender(() => heading.scrollIntoView?.({ block: 'nearest' }), {
      injector: this.injector,
    });
  }

  protected show(id: string): void {
    this.touched.set(this.options().several ? [...this.open(), id] : [id]);
  }

  protected toggleAll(): void {
    this.touched.set(this.areAllOpen() ? [] : this.items().map(({ id }) => id));
  }
}

/** Two when the first is only for one kind of screen. */
function firstOnEachScreen(items: readonly LayoutItem[]): readonly string[] {
  return (['phone', 'desktop'] as const).flatMap((screen) => {
    const first = items.find(({ only }) => !only || only === screen);
    return first ? [first.id] : [];
  });
}
