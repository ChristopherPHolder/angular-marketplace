import { Component, computed, inject, signal } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Card } from '@marketplace/design-system/card';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { REGIONS } from '@marketplace/entities/listing/model';
import { ShippingStore } from '@marketplace/selling/shipping/data-access';
import {
  MOST_PROFILES,
  ShippingProfile,
  copyOf,
  withProfile,
} from '@marketplace/selling/shipping/util';
import { ProfileForm } from '../profile-form/profile-form';

/** The ways a seller sends things, so that a listing only has to name one of them. */
@Component({
  selector: 'selling-shipping-profiles-page',
  imports: [
    Alert,
    Button,
    Card,
    LoadFailure,
    LoadingState,
    PageHeading,
    PageLayout,
    ProfileForm,
    Slot,
    TextPipe,
  ],
  templateUrl: './shipping-profiles-page.html',
  styleUrl: './shipping-profiles-page.scss',
})
export class ShippingProfilesPage {
  private readonly store = inject(ShippingStore);
  private readonly permissions = inject(Permissions);
  private readonly texts = inject(Texts);

  protected readonly profiles = this.store.profiles();
  protected readonly canManage = computed(() =>
    this.permissions.can('selling.shipping.manage'),
  );
  protected readonly hasRoom = computed(
    () =>
      this.profiles.hasValue() && this.profiles.value().length < MOST_PROFILES,
  );
  /** The one that is open, which may be new. */
  protected readonly open = signal<ShippingProfile | undefined>(undefined);
  protected readonly isNew = computed(() => {
    const open = this.open();
    return (
      open !== undefined &&
      this.profiles.hasValue() &&
      !this.profiles.value().some(({ id }) => id === open.id)
    );
  });
  protected readonly work = new Attempt(
    'That wasn’t saved. Try it again in a moment.',
  );

  constructor() {
    describePage(() => ({ title: 'Shipping profiles', isPrivate: true }));
  }

  protected places({ regions }: ShippingProfile): string {
    return REGIONS.filter(({ region }) =>
      regions.some((one) => one.region === region),
    )
      .map(({ label }) => this.texts.text(label))
      .join(', ');
  }

  protected add(): void {
    this.open.set({
      id: crypto.randomUUID(),
      name: '',
      readyInDays: 1,
      regions: [{ region: 'home', shipping: 5, fromDays: 1, toDays: 3 }],
    });
  }

  protected copy(profile: ShippingProfile): void {
    this.open.set(
      copyOf(
        profile,
        crypto.randomUUID(),
        this.texts.text('Copy of {name}', { name: profile.name }),
      ),
    );
  }

  protected async keep(profile: ShippingProfile): Promise<void> {
    if (await this.save(withProfile(this.now(), profile)))
      this.open.set(undefined);
  }

  protected remove(profile: ShippingProfile): Promise<boolean> {
    return this.save(this.now().filter(({ id }) => id !== profile.id));
  }

  private now(): readonly ShippingProfile[] {
    return this.profiles.hasValue() ? this.profiles.value() : [];
  }

  private save(profiles: readonly ShippingProfile[]): Promise<boolean> {
    return this.work.run(async () =>
      this.profiles.set(await this.store.saveProfiles(profiles)),
    );
  }
}
