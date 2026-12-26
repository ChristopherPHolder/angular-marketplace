import type { AttributeValues } from '@marketplace/core/catalog/util';
import {
  type RegionTerms,
  withRegions,
} from '@marketplace/entities/listing/model';

/** How a seller sends one kind of thing: small parcels, furniture, letters. */
export interface ShippingProfile {
  readonly id: string;
  readonly name: string;
  /** Working days until it leaves. */
  readonly readyInDays: number;
  /** Shipping is free from this much on. */
  readonly freeFrom?: number;
  readonly regions: readonly RegionTerms[];
}

export const MOST_PROFILES = 20;

/** Why this can’t be saved yet, in English. */
export function profileProblem(
  { id, name, readyInDays, regions }: ShippingProfile,
  others: readonly ShippingProfile[],
): string | undefined {
  const called = name.trim().toLowerCase();
  if (!called) return 'Give it a name you find again';
  if (
    others.some(
      (one) => one.id !== id && one.name.trim().toLowerCase() === called,
    )
  )
    return 'Another one is called like that already';
  if (!(readyInDays >= 0 && readyInDays <= 30))
    return 'It has to leave within 30 days';
  if (!regions.length) return 'Choose at least one place it goes to';
  if (regions.some(({ fromDays, toDays }) => fromDays > toDays))
    return 'The first number of days has to be the smaller one';
  return undefined;
}

/** What somebody in a region pays for shipping, and when it is there. */
export function shippingFor(
  { regions, freeFrom, readyInDays }: ShippingProfile,
  region: string,
  worth: number,
):
  | {
      readonly price: number;
      readonly fromDays: number;
      readonly toDays: number;
    }
  | undefined {
  const terms = regions.find((one) => one.region === region);
  if (!terms) return undefined;
  return {
    price: freeFrom !== undefined && worth >= freeFrom ? 0 : terms.shipping,
    fromDays: readyInDays + terms.fromDays,
    toDays: readyInDays + terms.toDays,
  };
}

/** A listing keeps what it says now: changing the profile later leaves it alone. */
export function withTermsOf(
  attributes: AttributeValues,
  { regions, freeFrom, readyInDays }: ShippingProfile,
): AttributeValues {
  const { 'ships-free-from': _, ...others } = attributes;
  return withRegions(
    others,
    regions.map((terms) => ({
      ...terms,
      fromDays: readyInDays + terms.fromDays,
      toDays: readyInDays + terms.toDays,
    })),
    freeFrom,
  );
}

/** A copy is how most of them start. */
export function copyOf(
  profile: ShippingProfile,
  id: string,
  name: string,
): ShippingProfile {
  return { ...profile, id, name };
}

export function withProfile(
  profiles: readonly ShippingProfile[],
  profile: ShippingProfile,
): readonly ShippingProfile[] {
  return profiles.some(({ id }) => id === profile.id)
    ? profiles.map((one) => (one.id === profile.id ? profile : one))
    : [...profiles, profile];
}
