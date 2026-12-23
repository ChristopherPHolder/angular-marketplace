import {
  Component,
  booleanAttribute,
  computed,
  input,
  model,
  output,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FoundPlace } from '@marketplace/core/maps/util';
import { Combobox } from '@marketplace/design-system/combobox';
import { FormField } from '@marketplace/design-system/form-field';
import { CarriagePlace } from '@marketplace/services/transport/util';

/** Finds a street or a town while somebody types. The page looks it up. */
@Component({
  selector: 'services-place-search',
  imports: [Combobox, FormField, TextPipe],
  template: `
    <ds-form-field [label]="label() | text" [help]="help() | text">
      <ds-combobox
        remote
        [value]="value()"
        [options]="options()"
        [loading]="loading()"
        [placeholder]="'Street or town' | text"
        [emptyLabel]="'We can’t find this place' | text"
        [clearLabel]="'Clear' | text"
        (searched)="searched.emit($event)"
        (valueChange)="choose($event)"
      />
    </ds-form-field>
  `,
})
export class PlaceSearch {
  readonly label = input.required<string>();
  readonly help = input('');
  readonly found = input<readonly FoundPlace[]>([]);
  readonly loading = input(false, { transform: booleanAttribute });
  readonly place = model<CarriagePlace>();
  /** What somebody types. */
  readonly searched = output<string>();

  protected readonly value = computed(() => this.place()?.label ?? '');
  /** The chosen one is among them, so the field can show its name. */
  protected readonly options = computed(() => {
    const labels = this.found().map(({ label }) => label);
    const chosen = this.value();
    const all =
      !chosen || labels.includes(chosen) ? labels : [chosen, ...labels];
    return [...new Set(all)].map((label) => ({ value: label, label }));
  });

  protected choose(label: string): void {
    if (label === this.value()) return;
    this.place.set(this.found().find((one) => one.label === label));
  }
}
