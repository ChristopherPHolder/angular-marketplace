import {
  defineOptions,
  oneOf,
  text,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';

/** What a market can choose about this widget. */
export const CONTRACT_STATUS = defineOptions({
  title: text('Your contract', 'Heading'),
  whenEmpty: oneOf(
    { hide: 'Hide it', say: 'Say so' },
    'When there is nothing to show',
  ),
});

export const contractStatusSettings = settingsOf(CONTRACT_STATUS);
