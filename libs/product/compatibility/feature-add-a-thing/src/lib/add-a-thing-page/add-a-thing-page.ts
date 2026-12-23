import { Component, computed, inject, linkedSignal } from '@angular/core';
import { AttributeForm } from '@marketplace/core/catalog/ui';
import { AttributeValues } from '@marketplace/core/catalog/util';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import {
  Navigation,
  injectAddressValues,
} from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { MyThings } from '@marketplace/product/compatibility/data-access';

/**
 * Asks what somebody has, with the questions the market set up for that kind of
 * thing. Whoever came from a listing goes back there and sees whether it fits.
 */
@Component({
  selector: 'product-add-a-thing-page',
  imports: [
    AttributeForm,
    Button,
    EmptyState,
    FormField,
    Input,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './add-a-thing-page.html',
  styleUrl: './add-a-thing-page.scss',
})
export class AddAThingPage {
  private readonly things = inject(MyThings);
  private readonly navigation = inject(Navigation);
  /** Which kind, which one to change, and the listing they came from. */
  protected readonly asked = injectAddressValues(() => ({
    kind: '',
    thing: '',
    for: '',
  }));

  /** The one to change. It is there as soon as the browser remembers it. */
  protected readonly known = computed(() =>
    this.things.find(this.asked.values().thing),
  );
  protected readonly kinds = computed(() =>
    Object.entries(this.things.kinds()).map(([name, { label }]) => ({
      name,
      label,
    })),
  );
  /** Where there is only one kind, nobody has to pick it. */
  protected readonly kind = computed(() => {
    const kinds = this.things.kinds();
    const name =
      this.known()?.kind ||
      this.asked.values().kind ||
      (this.kinds().length === 1 ? this.kinds()[0].name : '');
    return name in kinds ? { name, type: kinds[name] } : undefined;
  });
  protected readonly name = linkedSignal(() => this.known()?.name ?? '');
  protected readonly says = computed(() => this.known()?.says ?? {});

  constructor() {
    const texts = inject(Texts);
    describePage(() => ({ title: texts.text('Tell us what you have') }));
  }

  protected save(kind: string, says: AttributeValues): void {
    this.things.save({
      id: this.known()?.id ?? crypto.randomUUID(),
      kind,
      name: this.name().trim(),
      says,
    });
    const listing = this.asked.values().for;
    void this.navigation.open(
      listing ? `listing/details/${listing}` : 'product/compatibility',
    );
  }
}
