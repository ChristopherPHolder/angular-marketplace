/** What routes and course progress mention, so they and the things themselves agree. */
const named = (
  names: readonly string[],
): readonly { readonly id: string; readonly name: string }[] =>
  names.map((name, index) => ({ id: `demo:${index + 1}`, name }));

export const WORLD_VEHICLES = named([
  'Van 1',
  'Van 2',
  'Van 3',
  'Van 4',
  'Box truck 1',
  'Box truck 2',
  'Cargo bike 1',
  'Cargo bike 2',
  'Cargo bike 3',
  'Small car 1',
  'Small car 2',
  'Trailer 1',
]);

export const WORLD_COURSES = named([
  'Lifting without harm',
  'Fire safety',
  'At the till',
  'Driving a van',
  'Packing fragile things',
  'Answering complaints',
  'Spotting fakes',
  'First aid',
  'Good pictures of goods',
  'Repairing bicycles',
  'Selling without pushing',
  'Keeping data safe',
]);
