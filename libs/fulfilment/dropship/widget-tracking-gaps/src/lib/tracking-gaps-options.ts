/** What a market can choose about this widget. */
export interface TrackingGapsOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const TRACKING_GAPS_DEFAULTS: TrackingGapsOptions = {
  title: 'Parcels without tracking',
  text: 'Some suppliers have not sent tracking numbers.',
  link: 'Check dropship orders',
  path: 'fulfilment/dropship',
  canClose: true,
};

/** Fills the gaps. */
export function readTrackingGapsOptions(
  options: Partial<TrackingGapsOptions> = {},
): TrackingGapsOptions {
  return { ...TRACKING_GAPS_DEFAULTS, ...options };
}
