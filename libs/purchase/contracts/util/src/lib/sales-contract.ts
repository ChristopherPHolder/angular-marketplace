import { Money } from '@marketplace/toolkit/money';
import { ContractTerms } from './contract-rules';

export type ContractSide = 'seller' | 'buyer';

export interface ContractParty {
  readonly name: string;
  /** Line by line, the way an envelope says it. */
  readonly address: readonly string[];
}

export interface ContractItem {
  readonly name: string;
  readonly quantity: number;
  /** For one. */
  readonly price: Money;
  /** What the seller says about it, such as its age. A contract is only as good as that. */
  readonly facts: readonly ContractFact[];
}

/** The label is in English, for the `text` pipe. */
export interface ContractFact {
  readonly label: string;
  readonly value: string;
}

export interface Signature {
  readonly side: ContractSide;
  readonly name: string;
  readonly place: string;
  readonly signedAt: string;
  /** What somebody drew, as the address of a picture. */
  readonly picture?: string;
}

/** What two people agree on when one buys something from the other. */
export interface SalesContract {
  /** That of its order. */
  readonly id: string;
  readonly number: string;
  readonly madeAt: string;
  readonly seller: ContractParty;
  readonly buyer: ContractParty;
  readonly items: readonly ContractItem[];
  readonly delivery: Money;
  readonly total: Money;
  /** Whether it is sent, brought, picked up or downloaded. */
  readonly handover: 'parcel' | 'freight' | 'pickup' | 'digital';
  readonly handoverOn?: string;
  readonly terms: ContractTerms;
  /** What one of them wanted in it as well, in the order it came up. */
  readonly additions: readonly Addition[];
  readonly signatures: readonly Signature[];
  /** False once the order was called off. */
  readonly isOpen: boolean;
}

export interface Addition {
  readonly side: ContractSide;
  readonly text: string;
}

/** Which of them somebody is comes with it, because both open the same page. */
export interface MyContract extends SalesContract {
  readonly side: ContractSide;
}

export type ContractState =
  | 'your-turn'
  | 'their-turn'
  | 'signed'
  | 'called-off';

export const OTHER_SIDE: Readonly<Record<ContractSide, ContractSide>> = {
  buyer: 'seller',
  seller: 'buyer',
};

export function signatureOf(
  { signatures }: SalesContract,
  side: ContractSide,
): Signature | undefined {
  return signatures.find((signature) => signature.side === side);
}

export function isSigned(contract: SalesContract): boolean {
  return Boolean(
    signatureOf(contract, 'buyer') && signatureOf(contract, 'seller'),
  );
}

export function contractState(
  contract: SalesContract,
  side: ContractSide,
): ContractState {
  if (isSigned(contract)) return 'signed';
  if (!contract.isOpen) return 'called-off';
  return signatureOf(contract, side) ? 'their-turn' : 'your-turn';
}

/**
 * Nobody signed this version, so both sign again. What both have signed can't
 * change any more: `undefined`.
 */
export function withAddition<Contract extends SalesContract>(
  contract: Contract,
  addition: Addition,
): Contract | undefined {
  if (isSigned(contract) || !contract.isOpen) return undefined;
  return {
    ...contract,
    additions: [...contract.additions, addition],
    signatures: [],
  };
}

/** Signing twice changes nothing: the first signature is the one that counts. */
export function withSignature<Contract extends SalesContract>(
  contract: Contract,
  signature: Signature,
): Contract | undefined {
  if (signatureOf(contract, signature.side)) return contract;
  if (!contract.isOpen) return undefined;
  return { ...contract, signatures: [...contract.signatures, signature] };
}
