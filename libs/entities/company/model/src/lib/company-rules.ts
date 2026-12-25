import type { Company } from './company';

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
