import { CarriageService } from '@marketplace/services/transport/util';

/** What a market can choose about this widget. */
export interface TransportEstimateOptions {
  readonly title: string;
  /** Which of the three prices is shown. */
  readonly service: CarriageService['id'];
}

export function readTransportEstimateOptions(
  options: Partial<TransportEstimateOptions> = {},
): TransportEstimateOptions {
  return { title: 'Have it brought to you', service: 'tour', ...options };
}
