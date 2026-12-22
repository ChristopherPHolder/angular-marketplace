import { Money } from '@marketplace/toolkit/money';
import { DocumentFact, DocumentParty } from './business-documents';

export interface DocumentPicture {
  readonly src: string;
  readonly alt: string;
}

export interface ShippingLabelDocument {
  readonly sender: DocumentParty;
  readonly receiver: DocumentParty;
  /** Such as "Express, by 12:00". */
  readonly service: string;
  readonly trackingCode: string;
  readonly weight?: string;
  /** Which parcel of how many. */
  readonly parcel?: { readonly number: number; readonly count: number };
}

export interface ReturnLabelDocument extends ShippingLabelDocument {
  readonly order: string;
  /** ISO, such as `2026-12-22`. */
  readonly sendBefore: string;
  readonly reason?: string;
}

export interface TicketDocument {
  readonly title: string;
  readonly venue: string;
  /** ISO, such as `2026-12-22`. */
  readonly date: string;
  /** The way the venue says it: a ticket has no time zone. */
  readonly time: string;
  readonly holder: string;
  /** Such as row and seat. */
  readonly facts?: readonly DocumentFact[];
  readonly price?: Money;
  readonly code: string;
}

export interface CertificateDocument {
  /** Such as "Certificate of authenticity". */
  readonly title: string;
  readonly subject: string;
  readonly statement: string;
  readonly facts?: readonly DocumentFact[];
  readonly issuer: string;
  readonly date: string;
  /** To look it up, as anybody can print a certificate. */
  readonly code: string;
}

export interface GiftCardDocument {
  readonly shop: string;
  readonly value: Money;
  readonly code: string;
  readonly receiver?: string;
  readonly giver?: string;
  readonly message?: string;
  readonly validUntil?: string;
}

export interface PriceTagDocument {
  readonly title: string;
  readonly details?: string;
  readonly price: Money;
  readonly before?: Money;
  /** Such as "€4 per 100 g". Many countries ask for it. */
  readonly unitPrice?: string;
  readonly code?: string;
}

/** For the window of an agency, or behind the windscreen of a car. */
export interface WindowPosterDocument {
  readonly title: string;
  readonly place?: string;
  readonly price: Money;
  readonly picture?: DocumentPicture;
  readonly facts: readonly DocumentFact[];
  readonly text?: string;
  readonly seller: DocumentParty;
  readonly code?: string;
}

export interface CataloguePageDocument {
  readonly title: string;
  readonly page?: number;
  readonly items: readonly {
    readonly number: string;
    readonly title: string;
    readonly details?: string;
    readonly picture?: DocumentPicture;
    readonly price?: Money;
  }[];
}
