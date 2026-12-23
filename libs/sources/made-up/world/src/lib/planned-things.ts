/** What subscriptions, rentals and rate cards mention, so they and the things themselves agree. */
const named = (
  names: readonly string[],
): readonly { readonly id: string; readonly name: string }[] =>
  names.map((name, index) => ({ id: `demo:${index + 1}`, name }));

export const WORLD_PLANS = named([
  'Starter box',
  'Family box',
  'Coffee every month',
  'Repair care',
  'Seller basic',
  'Seller pro',
  'Tool library',
  'Delivery pass',
]);

export const WORLD_ASSETS = named([
  'Hammer drill',
  'Cargo trailer',
  'Projector',
  'Folding tables',
  'Pressure washer',
  'Sewing machine',
  'Party tent',
  'Floor sander',
  'Sound system',
  'Hand truck',
  'Ladder',
  'Espresso machine',
]);

export const WORLD_CARRIERS = named([
  'Harbour Parcel',
  'Northwind Freight',
  'Cycle Couriers',
  'Mill Valley Post',
  'Orchard Express',
  'Lakeside Logistics',
]);
