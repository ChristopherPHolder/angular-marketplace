import { describeKind } from '@marketplace/core/kinds/util';

import type { Claim } from './claim';
import {
  CLAIM_REASON_OPTIONS,
  CLAIM_STATUSES,
  CLAIM_WISH_OPTIONS,
} from './claim-options';

/** Everything the shared views, pages, stores and sources know about claims. */
export const CLAIM_KIND = describeKind<Claim>({
  name: 'claim',
  plural: 'claims',
  label: 'Claim',
  labelMany: 'Claims',
  icon: 'shield',
  title: 'subject',
  sort: '-openedAt',
  search: ['subject', 'description', 'orderName', 'openedByName'],
  statuses: CLAIM_STATUSES,
  way: ['open', 'waiting-for-seller', 'waiting-for-buyer'],
  look: {
    subtitle: 'orderName',
    amount: 'amount',
    facts: ['amount', 'reason', 'answerBy'],
    text: 'description',
    moment: 'openedAt',
    words: { name: 'description' },
    highlighted: ['amount', 'decision'],
  },
  isRecord: true,
  fields: [
    { name: 'subject', label: 'What is wrong', kind: 'text' },
    { name: 'description', label: 'What happened', kind: 'long-text' },
    {
      name: 'reason',
      label: 'Reason',
      kind: 'choice',
      options: CLAIM_REASON_OPTIONS,
    },
    {
      name: 'wish',
      label: 'What they want',
      kind: 'choice',
      options: CLAIM_WISH_OPTIONS,
    },
    {
      name: 'orderId',
      label: 'Order',
      kind: 'reference',
      to: 'order',
      nameField: 'orderName',
    },
    {
      name: 'openedById',
      label: 'Opened by',
      kind: 'reference',
      to: 'user',
      nameField: 'openedByName',
      isOwner: true,
    },
    { name: 'amount', label: 'Amount', kind: 'money' },
    { name: 'evidence', label: 'Pictures', kind: 'pictures' },
    {
      name: 'decision',
      label: 'Decision',
      kind: 'long-text',
      optional: true,
      asks: 'never',
    },
    { name: 'openedAt', label: 'Opened', kind: 'date', system: true },
    { name: 'answerBy', label: 'Answer until', kind: 'date', asks: 'never' },
  ],
});
