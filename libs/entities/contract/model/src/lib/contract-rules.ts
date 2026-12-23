import type { Contract } from './contract';
import type { ContractStatus } from './contract-options';

/** What to call one, in a list or a page title. */
export function contractTitle(contract: Contract): string {
  return contract.title;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<ContractStatus, readonly ContractStatus[]>> = {
  draft: ['review', 'cancelled'],
  review: ['signed', 'draft', 'cancelled'],
  signed: ['ended'],
  ended: [],
  cancelled: [],
};

const OPEN: readonly ContractStatus[] = ['draft', 'review'];

export function nextContractStatuses({
  status,
}: Pick<Contract, 'status'>): readonly ContractStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canContractBecome(
  { status }: Pick<Contract, 'status'>,
  next: ContractStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isContractOpen({ status }: Pick<Contract, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Why it can't be like this. */
export function contractProblem({
  startsAt,
  endsAt,
}: Pick<Contract, 'startsAt' | 'endsAt'>): string | undefined {
  return Date.parse(endsAt) < Date.parse(startsAt)
    ? 'It ends before it starts'
    : undefined;
}
