/**
 * Where moments belong on a ruler from 0 to 100, so that a long wait looks long.
 * Those close together keep some distance, or nobody could tell or tap them.
 *
 * @param moments from early to late, such as `2016` or `2016-05-02`
 * @param closest the smallest distance between two of them
 */
export function placesOnRuler(
  moments: readonly string[],
  closest = 6,
): readonly number[] {
  const times = moments.map((moment) => Date.parse(moment));
  const [first = 0] = times;
  const span = (times.at(-1) ?? first) - first || 1;
  const gap = Math.min(closest, 100 / Math.max(1, moments.length - 1));
  const places = times.map((time) => ((time - first) / span) * 100);
  // Once forwards to make room, and once back for whoever fell off the end.
  for (let index = 1; index < places.length; index++) {
    places[index] = Math.max(places[index], places[index - 1] + gap);
  }
  let end = 100;
  for (let index = places.length - 1; index >= 0; index--) {
    places[index] = Math.min(places[index], end);
    end = places[index] - gap;
  }
  return places.map((place) => Math.round(place * 10) / 10);
}
