import { Component, computed, input, output } from '@angular/core';
import { WidgetPlacement } from '@marketplace/core/configuration/util';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { toWords } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetSettings } from '@marketplace/core/widgets/util';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Select } from '@marketplace/design-system/select';

const SCREENS = [
  { value: '', label: 'Every screen' },
  { value: 'phone', label: 'Phones only' },
  { value: 'desktop', label: 'Large screens only' },
] as const;

/** How one widget looks in one place: its design, on which screens, and its own options. */
@Component({
  selector: 'studio-placement-form',
  imports: [FormField, Input, SchemaForm, Select, TextPipe],
  templateUrl: './placement-form.html',
  styleUrl: './placement-form.scss',
})
export class PlacementForm {
  readonly placement = input.required<WidgetPlacement>();
  /** The first one is what it looks like when nobody chooses. */
  readonly designs = input<readonly string[]>([]);
  /** What can be chosen about the widget. `null` when there is nothing. */
  readonly settings = input<WidgetSettings | null>();
  readonly changed = output<WidgetPlacement>();

  protected readonly screens = SCREENS;
  protected readonly looks = computed(() =>
    this.designs().map((value) => ({ value, label: toWords(value) })),
  );

  protected readonly answers = computed(
    () => this.settings()?.toAnswers(this.placement().options ?? {}) ?? {},
  );

  /** What is the usual is left out, so it follows when the widget changes. */
  protected choose(changes: {
    [K in keyof WidgetPlacement]?: WidgetPlacement[K] | '';
  }): void {
    const { widget } = this.placement();
    const kept = Object.entries({ ...this.placement(), ...changes }).filter(
      ([, value]) => value !== '' && value !== undefined,
    );
    this.changed.emit({ ...Object.fromEntries(kept), widget });
  }

  protected onlyOn(value: string): void {
    this.choose({
      only: SCREENS.find((screen) => screen.value === value)?.value,
    });
  }
}
