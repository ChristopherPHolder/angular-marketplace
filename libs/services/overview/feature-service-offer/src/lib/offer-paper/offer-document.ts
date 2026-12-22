import { ContractDocument } from '@marketplace/core/documents/util';
import { Texts } from '@marketplace/core/localization/util';
import { Quote, extraCost } from '@marketplace/entities/quote/model';

/** An offer the way somebody prints and signs it. */
export function offerDocument(offer: Quote, texts: Texts): ContractDocument {
  const clauses = [
    {
      title: 'What is in it',
      text: offer.includes.map((one) => texts.text(one)).join(', '),
    },
    { title: 'What it costs', text: priceOf(offer, texts) },
    {
      title: 'How long the offer holds',
      text: texts.text('Until {day}', { day: texts.date(offer.validUntil) }),
    },
    { title: 'What to know first', text: texts.text(offer.conditions ?? '') },
  ];
  return {
    number: offer.id.split(':').at(-1) ?? offer.id,
    date: offer.createdAt.slice(0, 10),
    title: offer.title,
    seller: { name: offer.provider, address: [] },
    customer: { name: offer.customerName, address: [] },
    facts: offer.listingName
      ? [{ label: 'It is about', value: offer.listingName }]
      : [],
    clauses: clauses
      .filter(({ text }) => text)
      .map(({ title, text }) => ({ title: texts.text(title), text })),
    signatures: [offer.provider, offer.customerName],
  };
}

function priceOf(offer: Quote, texts: Texts): string {
  if (!offer.monthly || !offer.months) return texts.money(offer.total);
  return texts.text(
    '{total} now, paid back in {months} payments of {monthly}. That is {extra} on top.',
    {
      total: texts.money(offer.total),
      months: offer.months,
      monthly: texts.money(offer.monthly),
      extra: texts.money({ ...offer.total, amount: extraCost(offer) ?? 0 }),
    },
  );
}
