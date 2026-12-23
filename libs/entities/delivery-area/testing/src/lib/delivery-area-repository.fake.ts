import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { DeliveryAreaRepository } from '@marketplace/entities/delivery-area/data-access';
import {
  DeliveryArea,
  DeliveryAreaDraft,
  canDeliveryAreaBecome,
  selectDeliveryAreas,
} from '@marketplace/entities/delivery-area/model';
import { deliveryAreaMother } from './delivery-area.mother';

/**
 * Keeps delivery areas in memory and really lists, finds and changes them.
 * Tell it what there is with `setDeliveryAreas()`.
 */
@Service({ autoProvided: false })
export class DeliveryAreaRepositoryFake
  implements Pick<DeliveryAreaRepository, keyof DeliveryAreaRepository>
{
  private items: readonly DeliveryArea[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setDeliveryAreas(items: readonly DeliveryArea[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getDeliveryAreas(): readonly DeliveryArea[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<DeliveryArea>> {
    this.check();
    return selectDeliveryAreas(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly DeliveryArea[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<DeliveryArea> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no delivery area ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: DeliveryAreaDraft): Promise<DeliveryArea> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = deliveryAreaMother.build({
      status: 'active',
      ...draft,
      id,
    });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<DeliveryAreaDraft>,
  ): Promise<DeliveryArea> {
    const before = await this.get(id);
    if (changes.status && !canDeliveryAreaBecome(before, changes.status)) {
      throw new ApiError(
        409,
        `${before.status} can't become ${changes.status}`,
      );
    }
    const after = { ...before, ...changes };
    this.items = this.items.map((one) => (one.id === id ? after : one));
    return after;
  }

  async remove(id: string): Promise<void> {
    await this.get(id);
    this.items = this.items.filter((one) => one.id !== id);
  }

  private check(): void {
    if (this.problem) throw this.problem;
  }
}

export function provideDeliveryAreaRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    DeliveryAreaRepositoryFake,
    {
      provide: DeliveryAreaRepository,
      useExisting: DeliveryAreaRepositoryFake,
    },
  ]);
}
