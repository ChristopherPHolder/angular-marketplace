import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  VehicleLoader,
  VehicleRepository,
} from '@marketplace/entities/vehicle/data-access';
import { Vehicle, VehicleDraft } from '@marketplace/entities/vehicle/model';
import {
  VehicleCard,
  VehicleHighlight,
  VehicleInspector,
  VehicleLabel,
  VehicleTile,
  VehicleTitlePipe,
} from '@marketplace/entities/vehicle/ui';

/** One record: vehicle, the way it looks across the market. */
@Component({
  selector: 'records-vehicle-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    VehicleCard,
    VehicleHighlight,
    VehicleInspector,
    VehicleLabel,
    VehicleTile,
    VehicleTitlePipe,
  ],
  templateUrl: './vehicle-record-page.html',
  styleUrl: './vehicle-record-page.scss',
})
export class VehicleRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(VehicleRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.logistics.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(VehicleLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Vehicle',
      description: 'One record: vehicle.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Vehicle>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<VehicleDraft>),
    );
    this.record.reload();
  }
}
