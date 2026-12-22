import { Component, inject } from '@angular/core';
import { HorsesStore } from '@marketplace/horses/data-access';
import { HorseCard } from '@marketplace/horses/ui';
import { BagStore } from '@marketplace/payments/data-access';
import { PageHeader } from '@marketplace/shared/ui';

@Component({
  selector: 'horses-listings',
  imports: [HorseCard, PageHeader],
  templateUrl: './horses-listings.html',
  styleUrl: './horses-listings.scss',
})
export class HorsesListings {
  protected readonly bag = inject(BagStore);
  protected readonly listings = inject(HorsesStore).listings;
}
