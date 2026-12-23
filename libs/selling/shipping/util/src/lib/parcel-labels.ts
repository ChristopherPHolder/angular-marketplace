import type {
  DocumentParty,
  ShippingLabelDocument,
} from '@marketplace/core/documents/util';

/** What our server says about a parcel somebody packs. Only its seller gets the address. */
export interface ParcelLabel {
  readonly shipmentId: string;
  readonly orderId: string;
  readonly orderNumber: string;
  readonly carrier: string;
  readonly trackingCode: string;
  readonly sender: DocumentParty;
  readonly receiver: DocumentParty;
  /** What the buyer wrote for whoever brings it. */
  readonly instructions?: string;
  /** Of all of its parcels together, in kilograms. */
  readonly weight: number;
  readonly parcels: number;
}

export interface LabelsAnswer {
  readonly labels: readonly ParcelLabel[];
  /** Paid, but nobody has said yet that they pack it. */
  readonly notPacked: readonly {
    readonly id: string;
    readonly number: string;
  }[];
}

/** One person has to be able to lift it. Heavier things go by freight. */
const HEAVIEST = 31.5;
export const MOST_PARCELS = 20;

/** Why this can’t be printed like that, in English. */
export function labelProblem({
  carrier,
  weight,
  parcels,
}: Pick<ParcelLabel, 'carrier' | 'weight' | 'parcels'>): string | undefined {
  if (!(weight > 0)) return 'Put it on a scale first';
  if (!Number.isInteger(parcels) || parcels < 1) return 'At least one parcel';
  if (parcels > MOST_PARCELS) return 'That needs a truck, not labels';
  if (carrier !== 'Heavy Haul' && weight / parcels > HEAVIEST)
    return 'Too heavy for one parcel. Make two of it.';
  return undefined;
}

/** A label for the outside of each of its parcels. */
export function labelDocuments(
  label: ParcelLabel,
  /** Such as `2.5 kg`. */
  weightText: (kilograms: number) => string,
): readonly ShippingLabelDocument[] {
  const { parcels: count, weight, carrier, trackingCode } = label;
  return Array.from({ length: count }, (_, index) => ({
    sender: label.sender,
    receiver: label.receiver,
    service: carrier,
    trackingCode: count > 1 ? `${trackingCode}-${index + 1}` : trackingCode,
    weight: weightText(Math.round((weight / count) * 100) / 100),
    ...(count > 1 && { parcel: { number: index + 1, count } }),
  }));
}

export interface Drop {
  readonly carrier: string;
  readonly parcels: number;
  readonly weight: number;
}

/** What to bring where. */
export function dropsOf(labels: readonly ParcelLabel[]): readonly Drop[] {
  const drops = new Map<string, Drop>();
  for (const { carrier, parcels, weight } of labels) {
    const known = drops.get(carrier) ?? { carrier, parcels: 0, weight: 0 };
    drops.set(carrier, {
      carrier,
      parcels: known.parcels + parcels,
      weight: Math.round((known.weight + weight) * 100) / 100,
    });
  }
  return [...drops.values()].toSorted((one, other) =>
    one.carrier.localeCompare(other.carrier),
  );
}
