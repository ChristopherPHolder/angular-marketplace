import { readRules } from '@marketplace/core/configuration/util';
import type { Address } from '@marketplace/entities/address/model';
import type { Listing } from '@marketplace/entities/listing/model';
import type { Order } from '@marketplace/entities/order/model';
import type { Seller } from '@marketplace/entities/seller/model';
import {
  CONTRACT_RULES,
  ContractFact,
  ContractSide,
  MyContract,
} from '@marketplace/purchase/contracts/util';
import { AreaMarket } from '@marketplace/server/plugins';
import { KeptContract } from './contract-drawer';

/** Puts together what an order, its things and its people say. */
export async function writeContract(
  { data, configuration }: AreaMarket,
  order: Order,
  { additions, signatures }: KeptContract,
  side: ContractSide,
): Promise<MyContract> {
  const [listings, [seller], [address]] = await Promise.all([
    data.find(
      'listing',
      order.lines.map(({ listingId }) => listingId),
    ),
    data.find('seller', [order.sellerId]),
    data.find('address', [order.addressId]),
  ]);
  const factsOf = (listingId: string): readonly ContractFact[] => {
    const listing = listings.find(({ id }) => id === listingId);
    return listing
      ? cardFacts(configuration, listing as unknown as Listing)
      : [];
  };

  return {
    id: order.id,
    number: order.number,
    madeAt: order.placedAt,
    seller: {
      name: order.sellerName,
      address: seller ? [(seller as unknown as Seller).city] : [],
    },
    buyer: {
      name: order.buyerName,
      address: address
        ? linesOf(address as unknown as Address)
        : [order.addressName],
    },
    items: order.lines.map((line) => ({
      name: line.listingName,
      quantity: line.quantity,
      price: line.price,
      facts: factsOf(line.listingId),
    })),
    delivery: order.delivery,
    total: order.total,
    handover: order.deliveryMode,
    ...(order.expectedAt && { handoverOn: order.expectedAt.slice(0, 10) }),
    terms: readRules(configuration, 'purchase/contracts', CONTRACT_RULES),
    additions,
    signatures,
    isOpen: !['cancelled', 'returned'].includes(order.status),
    side,
  };
}

const linesOf = ({ street, extra, postalCode, city, country }: Address) =>
  [street, extra, `${postalCode} ${city}`, country].filter(
    (line): line is string => Boolean(line),
  );

/** What the market shows on its cards matters most, so it belongs in writing. */
function cardFacts(
  { catalog }: AreaMarket['configuration'],
  { type, attributes }: Listing,
): readonly ContractFact[] {
  return (catalog[type]?.attributes ?? [])
    .filter(({ onCard }) => onCard)
    .flatMap(({ name, label, unit }) => {
      const value: unknown = attributes[name];
      return typeof value === 'string' || typeof value === 'number'
        ? [{ label, value: unit ? `${value} ${unit}` : `${value}` }]
        : [];
    });
}
