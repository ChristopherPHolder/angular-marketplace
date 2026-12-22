import { Component, computed, input, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';

export type Device = 'phone' | 'tablet' | 'desktop';

const DEVICES: readonly {
  readonly name: Device;
  readonly label: string;
  readonly width: number;
}[] = [
  { name: 'phone', label: 'Phone', width: 390 },
  { name: 'tablet', label: 'Tablet', width: 768 },
  { name: 'desktop', label: 'Computer', width: 1200 },
];

/**
 * What is inside, as wide as on a phone, a tablet or a computer. It answers
 * container queries, so parts that ask for the size of the window look the same
 * everywhere. Nothing in it can be pressed.
 */
@Component({
  selector: 'selling-device-preview',
  imports: [SegmentedControl, SegmentedOption, TextPipe],
  template: `<ds-segmented-control
      size="small"
      [label]="'Look at it on' | text"
      [value]="device()"
      (valueChange)="choose($event)"
    >
      @for (one of devices; track one.name) {
        <ds-segmented-option [value]="one.name">{{
          one.label | text
        }}</ds-segmented-option>
      }
    </ds-segmented-control>
    <div class="window">
      <div
        class="screen"
        inert
        [attr.data-device]="device()"
        [style.width.px]="width()"
      >
        <ng-content />
      </div>
    </div>`,
  styleUrl: './device-preview.scss',
  host: { role: 'group', '[attr.aria-label]': 'label()' },
})
export class DevicePreview {
  readonly label = input.required<string>();
  readonly device = model<Device>('phone');

  protected readonly devices = DEVICES;
  protected readonly width = computed(
    () => DEVICES.find(({ name }) => name === this.device())?.width,
  );

  protected choose(name: string): void {
    const chosen = DEVICES.find((device) => device.name === name);
    if (chosen) this.device.set(chosen.name);
  }
}
