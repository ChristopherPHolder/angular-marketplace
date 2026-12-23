import type { Company } from './company';
import type { CompanyStatus } from './company-options';

/** What to call one, in a list or a page title. */
export function companyTitle(company: Company): string {
  return company.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<CompanyStatus, readonly CompanyStatus[]>> = {
  prospect: ['active', 'ended'],
  active: ['paused', 'ended'],
  paused: ['active', 'ended'],
  ended: [],
};

const OPEN: readonly CompanyStatus[] = ['prospect', 'paused'];

export function nextCompanyStatuses({
  status,
}: Pick<Company, 'status'>): readonly CompanyStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canCompanyBecome(
  { status }: Pick<Company, 'status'>,
  next: CompanyStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isCompanyOpen({ status }: Pick<Company, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Whether somebody speaks for them, as long as we have something to do with them. */
export function mayActForCompany(
  { memberIds, status }: Pick<Company, 'memberIds' | 'status'>,
  userId: string,
): boolean {
  return status !== 'ended' && memberIds.includes(userId);
}

/** Why it can't be like this. */
export function companyProblem({
  contactId,
  memberIds,
  status,
}: Pick<Company, 'contactId' | 'memberIds' | 'status'>): string | undefined {
  if (new Set(memberIds).size < memberIds.length)
    return 'Somebody is in there twice';
  if (status === 'active' && !memberIds.includes(contactId))
    return 'The contact has to be one of their people';
  return undefined;
}
