import {
  ContractDocument,
  DocumentFact,
} from '@marketplace/core/documents/util';
import { Texts } from '@marketplace/core/localization/util';
import { Sentence, SentenceValue, clausesOf } from './contract-clauses';
import { ContractSide, SalesContract } from './sales-contract';

export const SIDE_NAMES: Readonly<Record<ContractSide, string>> = {
  seller: 'Seller',
  buyer: 'Buyer',
};

/** A contract the way it is printed and kept, in the language of the reader. */
export function contractPaper(
  contract: SalesContract,
  texts: Texts,
): ContractDocument {
  const { number, madeAt, seller, buyer, items, signatures } = contract;
  return {
    title: 'Sales contract',
    number,
    date: madeAt.slice(0, 10),
    seller,
    customer: buyer,
    facts: items.flatMap(({ name, facts }): readonly DocumentFact[] => [
      ...(facts.length ? [{ label: 'It is about', value: name }] : []),
      ...facts,
    ]),
    clauses: clausesOf(contract).map(({ title, sentences }) => ({
      title: texts.text(title),
      text: sentences.map((sentence) => write(sentence, texts)).join('\n'),
    })),
    signatures: Object.values(SIDE_NAMES),
    signed: signatures.map(({ side, name, place, signedAt, picture }) => ({
      role: SIDE_NAMES[side],
      name,
      place,
      date: signedAt.slice(0, 10),
      picture,
    })),
  };
}

function write({ text, values = {} }: Sentence, texts: Texts): string {
  const written = Object.entries(values).map(([name, value]) => [
    name,
    writeValue(value, texts),
  ]);
  return texts.text(text, Object.fromEntries(written));
}

function writeValue(value: SentenceValue, texts: Texts): string | number {
  if (typeof value !== 'object') return value;
  return 'money' in value ? texts.money(value.money) : texts.date(value.day);
}
