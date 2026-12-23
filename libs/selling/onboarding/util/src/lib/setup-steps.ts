import type { Seller, SellerDraft } from '@marketplace/entities/seller/model';

/** What somebody says who wants to sell. The rest comes later. */
export type ShopApplication = Pick<SellerDraft, 'name' | 'kind' | 'city'>;

/** Something to do before a shop is ready for its first buyers. In English. */
export interface SetupStep {
  readonly name: 'profile' | 'business' | 'listing';
  readonly label: string;
  /** Where it is done, within the market. */
  readonly link: string;
  readonly isDone: boolean;
}

/** What buyers can hold on to when somebody sells as a business. */
export type BusinessDetails = Pick<
  Seller,
  'legalName' | 'registrationNumber' | 'contactEmail' | 'contactPhone'
>;

export const isComplete = ({ name, city }: ShopApplication): boolean =>
  Boolean(name.trim() && city.trim());

export function businessDetails({
  legalName,
  registrationNumber,
  contactEmail,
  contactPhone,
}: Seller): BusinessDetails {
  return { legalName, registrationNumber, contactEmail, contactPhone };
}

/** Not every business is in a register, or has a phone. */
export const hasBusinessDetails = ({
  legalName,
  contactEmail,
}: BusinessDetails): boolean => Boolean(legalName?.trim() && contactEmail);

/** @param listings how many things they have put up, also drafts */
export function setupSteps(
  seller: Seller,
  listings: number,
): readonly SetupStep[] {
  const isBusiness = seller.kind === 'professional';
  return [
    {
      name: 'profile',
      label: 'Show people who you are',
      link: 'selling/shopfront',
      isDone: Boolean(seller.logo && seller.about),
    },
    ...(isBusiness
      ? [
          {
            name: 'business' as const,
            label: 'Say which business it is',
            link: 'selling/onboarding/business-details',
            isDone: hasBusinessDetails(seller),
          },
        ]
      : []),
    {
      name: 'listing',
      label: 'Put up the first thing you sell',
      link: 'selling/editor',
      isDone: listings > 0,
    },
  ];
}
