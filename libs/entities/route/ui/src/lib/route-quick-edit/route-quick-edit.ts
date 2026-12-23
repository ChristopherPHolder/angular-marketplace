import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Route } from '@marketplace/entities/route/model';

/** The few things about one round that change often, without its whole form. */
@Component({
  selector: 'entity-route-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './route-quick-edit.html',
  styleUrl: './route-quick-edit.scss',
})
export class RouteQuickEdit {
  readonly route = input.required<Route>();
  /** Only what was changed. */
  readonly saved = output<Partial<Route>>();

  private readonly start = computed(() => ({
    name: this.route().name ?? '',
    startsAt: (this.route().startsAt ?? '').slice(0, 10),
    distance: this.route().distance ?? null,
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });

  protected set(field: string, value: unknown): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected reset(): void {
    this.draft.set({ ...this.start() });
  }

  protected save(event: Event): void {
    event.preventDefault();
    const draft = this.draft();
    const all = {
      name: String(draft['name']),
      startsAt: String(draft['startsAt']),
      distance: Number(draft['distance']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
