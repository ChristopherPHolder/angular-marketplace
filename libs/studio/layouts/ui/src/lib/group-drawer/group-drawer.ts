import { Component, computed, input, model, output } from '@angular/core';
import { Section, Slots } from '@marketplace/core/configuration/util';
import { WhenForm } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Drawer } from '@marketplace/design-system/drawer';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Select } from '@marketplace/design-system/select';
import { ArrangementParts } from '../arrangement-parts';
import { Spot, groupAt, replaceGroup } from '../spots';

const ON_PHONE = [
  { value: '', label: 'Where it stands here' },
  { value: 'first', label: 'Before everything else in its place' },
  { value: 'last', label: 'After everything else in its place' },
] as const;

/** What a group is called, who sees it, and where it stands on a phone. */
@Component({
  selector: 'studio-group-drawer',
  imports: [Button, Drawer, FormField, Input, Select, TextPipe, WhenForm],
  templateUrl: './group-drawer.html',
  styleUrl: './group-drawer.scss',
})
export class GroupDrawer {
  /** The group it is about. It is closed without one. */
  readonly spot = model<Spot>();
  readonly slots = input.required<Slots>();
  readonly parts = input.required<ArrangementParts>();
  /** Then something can be only for some kinds of listing. */
  readonly forListings = input(false);
  readonly changed = output<Slots>();

  protected readonly onPhone = ON_PHONE;
  protected readonly group = computed(() => {
    const spot = this.spot();
    return spot && groupAt(this.slots(), spot);
  });
  /** One inside of another moves with it. */
  protected readonly isOutermost = computed(
    () => this.spot()?.path.length === 1,
  );
  protected readonly listingTypes = computed(() =>
    this.forListings() ? this.parts().listingTypes() : [],
  );

  protected set(changes: Partial<Section>): void {
    const spot = this.spot();
    const group = this.group();
    if (!spot || !group) return;
    this.changed.emit(
      replaceGroup(this.slots(), spot, { ...group, ...changes }),
    );
  }

  protected standOnPhone(value: string): void {
    this.set({
      onPhone: value === 'first' || value === 'last' ? value : undefined,
    });
  }
}
