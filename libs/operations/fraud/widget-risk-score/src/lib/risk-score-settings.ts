import { widgetSettings } from '@marketplace/core/widgets/util';
import { readRiskScoreOptions } from './risk-score-options';

/** What the studio asks about “Risk score”. */
export const riskScoreSettings = widgetSettings(readRiskScoreOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
]);
