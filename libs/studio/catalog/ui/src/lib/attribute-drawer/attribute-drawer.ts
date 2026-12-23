import { Component, inject, input, output } from '@angular/core';
import { Field } from '@marketplace/core/catalog/ui';
import { AttributeDefinition } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Drawer } from '@marketplace/design-system/drawer';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Select, SelectOption } from '@marketplace/design-system/select';
import { UniqueIds } from '@marketplace/toolkit/ids';

/** One question: what it says, how it is answered, and where the answer shows. */
@Component({
  selector: 'studio-attribute-drawer',
  imports: [Alert, Button, Drawer, Field, FormField, Input, Select, TextPipe],
  templateUrl: './attribute-drawer.html',
  styleUrl: './attribute-drawer.scss',
})
export class AttributeDrawer {
  /** It is closed without one. */
  readonly attribute = input<AttributeDefinition>();
  /** How something can be asked, such as a number or a few choices. */
  readonly fieldTypes = input.required<readonly SelectOption[]>();
  /** Of the listings that were read, how many say something here. */
  readonly answered = input(0);
  readonly read = input(0);
  /** The headings this kind has already. */
  readonly groups = input<readonly string[]>([]);
  readonly changed = output<AttributeDefinition>();
  readonly removed = output<void>();
  readonly closed = output<void>();

  protected readonly groupsId = inject(UniqueIds).next('groups');

  protected rename(label: string): void {
    if (label.trim()) this.change({ label: label.trim() });
  }

  protected stand(group: string): void {
    this.change({ group: group.trim() || undefined });
  }

  /** What only the type before knew makes no sense for another. */
  protected become(type: string): void {
    if (type === this.attribute()?.type) return;
    this.change({
      type,
      filter: undefined,
      unit: undefined,
      settings: undefined,
    });
  }

  private change(changes: Partial<AttributeDefinition>): void {
    const attribute = this.attribute();
    if (attribute) this.changed.emit({ ...attribute, ...changes });
  }
}
