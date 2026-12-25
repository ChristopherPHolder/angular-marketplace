import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Task, TaskDraft } from '@marketplace/entities/task/model';
import {
  TaskLoader,
  TaskRepository,
} from '@marketplace/entities/task/data-access';
import { VehiclesStore } from '@marketplace/fleet/vehicles/data-access';
import { VehicleLoader } from '@marketplace/entities/vehicle/data-access';

/** Keeping vehicles safe. */
@Service()
export class MaintenanceStore extends KindStore<Task, TaskDraft> {
  protected readonly domain = 'fleet/maintenance';
  protected readonly loader = inject(TaskLoader);
  protected readonly repository = inject(TaskRepository);
  protected override readonly moves = ['doing', 'done'] as const;
  protected override readonly leavesTracesIn = [inject(VehiclesStore)];
  readonly vehicles = moreOf(VehicleLoader);
  readonly vehicle = oneOf(VehicleLoader);
}
