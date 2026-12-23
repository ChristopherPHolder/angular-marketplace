import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Vehicle } from './vehicle';

/** From the start, unless asked otherwise. */
export const STANDARD_VEHICLE_SORT = 'name';

/** The words one is found by. */
export function vehicleWords(vehicle: Vehicle): string {
  return [vehicle.name, vehicle.plate, vehicle.note].filter(Boolean).join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectVehicles(
  vehicles: readonly Vehicle[],
  {
    text = '',
    sort = STANDARD_VEHICLE_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Vehicle> {
  const { items, total } = searchWithin(
    vehicles,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: vehicleWords, values: (vehicle) => ({ ...vehicle }), pageSize },
  );
  return { items, total, page, pageSize };
}
