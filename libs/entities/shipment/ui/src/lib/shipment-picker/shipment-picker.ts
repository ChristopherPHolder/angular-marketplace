import {
  Component,
  booleanAttribute,
  computed,
  input,
  model,
  output,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Combobox } from '@marketplace/design-system/combobox';
import { Shipment, shipmentTitle } from '@marketplace/entities/shipment/model';

import type { FormValueControl } from '@angular/forms/signals';
import { ShipmentLabel } from '../shipment-label/shipment-label';

/** Chooses one of several deliveries by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-shipment-picker',
  imports: [Combobox, ShipmentLabel, TextPipe],
  templateUrl: './shipment-picker.html',
  styleUrl: './shipment-picker.scss',
})
export class ShipmentPicker implements FormValueControl<string> {
  readonly shipments = input.required<readonly Shipment[]>();
  /** The id of the chosen one. */
  readonly value = model('');
  /** Names the field where there is no `ds-form-field` around it. */
  readonly label = input('');
  readonly remote = input(false, { transform: booleanAttribute });
  readonly loading = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly touch = output<void>();
  readonly searched = output<string>();

  protected readonly options = computed(() =>
    this.shipments().map((shipment) => ({
      value: shipment.id,
      label: shipmentTitle(shipment),
      hint: shipment.carrier,
    })),
  );
  protected readonly chosen = computed(() =>
    this.shipments().find(({ id }) => id === this.value()),
  );
}
