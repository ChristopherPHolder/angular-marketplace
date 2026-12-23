import { Money } from '@marketplace/toolkit/money';

/** All dates are ISO, such as `2026-12-22`. */
type Day = string;

/** A person or company, the way an envelope says it. */
export interface DocumentParty {
  readonly name: string;
  /** Line by line, in the order of their country. */
  readonly address: readonly string[];
  readonly contact?: string;
  readonly taxNumber?: string;
}

/** Something worth knowing: `{ label: 'Order', value: '1024' }`. */
export interface DocumentFact {
  /** In English, for the `text` pipe. */
  readonly label: string;
  readonly value: string;
}

/** What nearly every document says at the top. */
export interface DocumentBasics {
  readonly number: string;
  readonly date: Day;
  readonly seller: DocumentParty;
  readonly customer?: DocumentParty;
  readonly facts?: readonly DocumentFact[];
  /** At the end, such as who to ask. */
  readonly note?: string;
}

export interface DocumentLine {
  readonly label: string;
  readonly details?: string;
  /** Can be a part, such as 1.5 hours. */
  readonly quantity: number;
  /** For one. Negative for a discount. */
  readonly price: Money;
  /** In percent. */
  readonly taxRate: number;
}

export interface PricedDocument extends DocumentBasics {
  readonly currency: string;
  readonly lines: readonly DocumentLine[];
  /** True where shops show prices with tax, false between companies. */
  readonly pricesIncludeTax: boolean;
  readonly paid?: Money;
}

export interface InvoiceDocument extends PricedDocument {
  readonly due: Day;
  /** Where to pay, and what to write there. */
  readonly payment?: readonly DocumentFact[];
}

export interface ReceiptDocument extends PricedDocument {
  /** Such as "Card ending in 4242". */
  readonly paidWith: string;
}

export interface QuoteDocument extends PricedDocument {
  readonly validUntil: Day;
}

/** For whoever opens the parcel, so without prices: it may be a present. */
export interface PackingSlipDocument extends DocumentBasics {
  readonly items: readonly PackedItem[];
}

export interface PackedItem {
  readonly label: string;
  readonly details?: string;
  readonly quantity: number;
  /** Where it lies in the warehouse. */
  readonly place?: string;
}

export interface StatementDocument extends DocumentBasics {
  readonly from: Day;
  readonly to: Day;
  readonly opening: Money;
  readonly entries: readonly StatementEntry[];
}

export interface StatementEntry {
  readonly date: Day;
  readonly label: string;
  /** Negative when money went out. */
  readonly amount: Money;
}

export interface ContractDocument extends DocumentBasics {
  readonly title: string;
  readonly clauses: readonly {
    readonly title: string;
    readonly text: string;
  }[];
  /** Who has to sign, such as "Tenant". */
  readonly signatures: readonly string[];
  /** Who did already, by the same words. The others get an empty line. */
  readonly signed?: readonly DocumentSignature[];
}

export interface DocumentSignature {
  readonly role: string;
  readonly name: string;
  readonly place: string;
  readonly date: Day;
  /** What they drew, as the address of a picture. */
  readonly picture?: string;
}

/** An empty result prints as a box to tick by hand. */
export type InspectionResult = 'good' | 'worn' | 'broken';

export interface InspectionSheetDocument extends DocumentBasics {
  readonly subject: string;
  readonly groups: readonly {
    readonly title: string;
    readonly points: readonly {
      readonly label: string;
      readonly result?: InspectionResult;
      readonly note?: string;
    }[];
  }[];
  readonly signatures: readonly string[];
}

/** Who gave what to whom, and in which state: keys, a car, a home. */
export interface HandoverFormDocument extends DocumentBasics {
  readonly subject: string;
  readonly items: readonly PackedItem[];
  /** Such as the mileage or the electricity meter. */
  readonly readings?: readonly DocumentFact[];
  readonly damage?: readonly string[];
  readonly signatures: readonly string[];
}
