/** What to do with a tape. In English, for the `text` pipe. */
const HOW: Readonly<Record<string, string>> = {
  chest: 'Around the widest part, with your arms down',
  waist: 'Where you bend to the side. Don’t hold your breath',
  hips: 'Around the widest part, with your feet together',
  'inside-leg': 'From the crotch down to the floor, without shoes',
  foot: 'From the heel to the longest toe, standing, in the evening',
  'foot-width': 'Across the ball of the foot, standing',
  finger: 'Around the finger, when your hands are warm',
  wrist: 'Where you want to wear it, not too tight',
  head: 'Around the forehead, just above your ears',
  hand: 'Around the palm, without the thumb',
  neck: 'Where a collar would sit, with one finger below the tape',
  shoulders: 'From one shoulder to the other, over your back',
  arm: 'From the shoulder to the wrist, with a bent elbow',
  height: 'With your back against a wall, without shoes',
};

/** How to measure what a column is named after, where that isn't obvious. */
export const howToMeasure = (measure: string): string | undefined =>
  HOW[measure];
