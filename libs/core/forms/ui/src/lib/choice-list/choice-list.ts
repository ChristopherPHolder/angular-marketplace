import { Component, input, model, output } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { FieldOption } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';

/** Choosing several options, each with its own checkbox. */
@Component({
  selector: 'core-choice-list',
  imports: [TextPipe],
  template: `
    @for (option of options(); track option.value) {
      <label>
        <input
          type="checkbox"
          [checked]="value().includes(option.value)"
          (change)="toggle(option.value)"
          (blur)="touch.emit()"
        />
        {{ option.label | text }}
      </label>
    }
  `,
  styleUrl: '../options.scss',
  host: { class: 'options' },
})
export class ChoiceList implements FormValueControl<readonly string[]> {
  readonly options = input.required<readonly FieldOption[]>();
  readonly value = model<readonly string[]>([]);
  readonly touch = output<void>();

  protected toggle(option: string): void {
    this.value.update((chosen) =>
      chosen.includes(option)
        ? chosen.filter((one) => one !== option)
        : [...chosen, option],
    );
  }
}
