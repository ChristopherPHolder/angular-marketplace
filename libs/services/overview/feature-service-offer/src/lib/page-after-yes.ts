import { Quote, QuoteKind } from '@marketplace/entities/quote/model';

export interface NextPage {
  /** Has to be on in this market. */
  readonly module: string;
  readonly path: string;
  readonly label: string;
}

const PAGES: Partial<Record<QuoteKind, NextPage>> = {
  loan: {
    module: 'services/finance',
    path: 'services/finance/my-loan',
    label: 'See every payment',
  },
  insurance: {
    module: 'services/insurance',
    path: 'services/insurance/my-policy',
    label: 'See what is covered',
  },
  transport: {
    module: 'services/transport',
    path: 'services/transport/my-transport',
    label: 'See when it comes',
  },
  paperwork: {
    module: 'services/paperwork',
    path: 'services/paperwork/my-paperwork',
    label: 'Hand in your papers',
  },
};

/** Where what somebody said yes to goes on. */
export function pageAfterYes({ id, kind }: Quote): NextPage | undefined {
  const page = PAGES[kind];
  return page && { ...page, path: `${page.path}/${id}` };
}
