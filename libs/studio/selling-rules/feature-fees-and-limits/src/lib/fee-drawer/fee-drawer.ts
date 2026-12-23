import { Component, computed, input, output } from '@angular/core';
import { FeeRule } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Drawer } from '@marketplace/design-system/drawer';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import {
  KindChoice,
  NamedKind,
  NumberSetting,
} from '@marketplace/studio/markets/ui';

/** What the market keeps, and of which sales. */
@Component({
  selector: 'studio-fee-drawer',
  imports: [
    Button,
    Drawer,
    FormField,
    Input,
    KindChoice,
    NumberSetting,
    TextPipe,
  ],
  templateUrl: './fee-drawer.html',
  styleUrl: './fee-drawer.scss',
})
export class FeeDrawer {
  /** It is closed without one. */
  readonly fee = input<FeeRule>();
  readonly currency = input.required<string>();
  readonly kinds = input.required<readonly NamedKind[]>();
  readonly ways = input.required<readonly NamedKind[]>();
  readonly locked = input(false);
  readonly changed = output<FeeRule>();
  readonly removed = output<void>();
  readonly closed = output<void>();

  protected readonly isUpsideDown = computed(() => {
    const { least = 0, most = Infinity } = this.fee() ?? {};
    return least > most;
  });

  protected rename(name: string): void {
    if (name.trim()) this.change({ name: name.trim() });
  }

  protected change(changes: Partial<FeeRule>): void {
    const fee = this.fee();
    if (fee) this.changed.emit({ ...fee, ...changes });
  }
}
