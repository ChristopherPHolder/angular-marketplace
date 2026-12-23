/** What somebody may do for a company. */
export interface CompanyRole {
  readonly id: string;
  /** In the words of that company. */
  readonly name: string;
  /** `<area>.<domain>.view` or `.manage`. */
  readonly permissions: readonly string[];
  /** May do everything. Nobody changes this one, and somebody always has it. */
  readonly isOwner: boolean;
}

/** Somebody who works for a company, or was asked to. */
export interface CompanyMember {
  readonly id: string;
  /** Who that is among the people of the market, as soon as it is known. */
  readonly personId?: string;
  readonly name: string;
  readonly email: string;
  readonly roleId: string;
  readonly invitedAt: string;
  /** Missing until they act for the company for the first time. */
  readonly joinedAt?: string;
}

export interface CompanyInvitation {
  readonly name: string;
  readonly email: string;
  readonly roleId: string;
}

/** Everybody who works for one company, with what each may do. */
export interface CompanyTeam {
  readonly members: readonly CompanyMember[];
  /** The one for owners first. */
  readonly roles: readonly CompanyRole[];
}
