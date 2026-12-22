import { Component, computed, signal } from '@angular/core';
import { NumberPlay } from '@marketplace/core/forms/ui';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  IMPORT_DUTIES_FIELDS,
  ImportDutiesNumbers,
  workOutImportDuties,
} from '../import-duties-numbers';
import {
  ImportDutiesOptions,
  readImportDutiesOptions,
} from '../import-duties-options';

/** What comes on top when something crosses a border. */
@Component({
  selector: 'purchase-import-duties-widget',
  imports: [AmountPipe, NumberPlay, TextPipe],
  templateUrl: './import-duties-widget.html',
  styleUrl: './import-duties-widget.scss',
})
export class ImportDutiesWidget {
  private readonly widget = injectWidget<ImportDutiesOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readImportDutiesOptions(this.widget.options);
  private readonly typed = signal<Partial<ImportDutiesNumbers>>({});
  protected readonly numbers = computed((): ImportDutiesNumbers => {
    const { value, delivery, duty, rate } = this.options;
    return { value, delivery, duty, rate, ...this.typed() };
  });
  protected readonly result = computed(() =>
    workOutImportDuties(this.numbers()),
  );

  protected change({
    name,
    value,
  }: {
    readonly name: keyof ImportDutiesNumbers;
    readonly value: number;
  }): void {
    this.typed.update((typed) => ({ ...typed, [name]: value }));
  }
  protected readonly fields = IMPORT_DUTIES_FIELDS;
}
