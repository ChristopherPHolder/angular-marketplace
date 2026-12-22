import { Component, inject } from '@angular/core';
import { BoatsStore } from '@marketplace/boats/data-access';
import { BoatCard } from '@marketplace/boats/ui';
import { BagStore } from '@marketplace/payments/data-access';
import { PageHeader } from '@marketplace/shared/ui';

@Component({
  selector: 'boats-listings',
  imports: [BoatCard, PageHeader],
  templateUrl: './boats-listings.html',
  styleUrl: './boats-listings.scss',
})
export class BoatsListings {
  protected readonly bag = inject(BagStore);
  protected readonly listings = inject(BoatsStore).listings;
}
