import { Clause, clausesOf } from './contract-clauses';
import { CONTRACT_RULES } from './contract-rules';
import {
  ContractSide,
  SalesContract,
  Signature,
  contractState,
  withAddition,
  withSignature,
} from './sales-contract';

const euros = (amount: number) => ({ amount, currency: 'EUR' });

const signedBy = (side: ContractSide): Signature => ({
  side,
  name: 'Somebody',
  place: 'Eastmere',
  signedAt: '2026-03-09T12:00:00Z',
});

const createContract = (
  changes: Partial<SalesContract> = {},
): SalesContract => ({
  id: 'demo:1',
  number: '1024',
  madeAt: '2026-03-09T12:00:00Z',
  seller: { name: 'Harbour Bikes', address: ['Eastmere'] },
  buyer: { name: 'Ada Field', address: ['Quay 4', '1020 Eastmere'] },
  items: [
    {
      name: 'City bike',
      quantity: 1,
      price: euros(400),
      facts: [{ label: 'Gears', value: '8' }],
    },
  ],
  delivery: euros(0),
  total: euros(400),
  handover: 'pickup',
  terms: CONTRACT_RULES.standard,
  additions: [],
  signatures: [],
  isOpen: true,
  ...changes,
});

describe('signing', () => {
  it('knows whose turn it is', () => {
    const contract = createContract({ signatures: [signedBy('seller')] });

    expect(contractState(contract, 'buyer')).toBe('your-turn');
    expect(contractState(contract, 'seller')).toBe('their-turn');
  });

  it('is done when both have signed, also if the order was called off later', () => {
    const contract = withSignature(
      createContract({ signatures: [signedBy('seller')] }),
      signedBy('buyer'),
    );

    expect(contract).toMatchObject({ signatures: { length: 2 } });
    expect(
      contractState(
        { ...createContract(), ...contract, isOpen: false },
        'buyer',
      ),
    ).toBe('signed');
  });

  it('counts the first signature of somebody who signs twice', () => {
    const contract = createContract({ signatures: [signedBy('seller')] });

    expect(
      withSignature(contract, { ...signedBy('seller'), place: 'Elsewhere' }),
    ).toBe(contract);
  });

  it('starts again when something is added', () => {
    const contract = createContract({ signatures: [signedBy('seller')] });

    const changed = withAddition(contract, {
      side: 'buyer',
      text: 'With both keys',
    });

    expect(changed).toMatchObject({
      additions: [{ text: 'With both keys' }],
      signatures: [],
    });
  });

  it('takes nothing more once it is signed or called off', () => {
    const signed = createContract({
      signatures: [signedBy('seller'), signedBy('buyer')],
    });
    const calledOff = createContract({ isOpen: false });
    const addition = { side: 'buyer', text: 'With both keys' } as const;

    expect(withAddition(signed, addition)).toBeUndefined();
    expect(withAddition(calledOff, addition)).toBeUndefined();
    expect(withSignature(calledOff, signedBy('buyer'))).toBeUndefined();
  });
});

describe(clausesOf, () => {
  it('only lets people change their mind about what was sent', () => {
    expect(titlesOf({ handover: 'parcel' })).toContain(
      'If the buyer changes their mind',
    );
    expect(titlesOf({ handover: 'pickup' })).not.toContain(
      'If the buyer changes their mind',
    );
  });

  it('sells as seen where the market says so', () => {
    const terms = { ...CONTRACT_RULES.standard, warrantyMonths: 0 };

    expect(readText({ terms })).toContain('It is sold as seen.');
    expect(readText({})).toContain('for {months} months');
  });

  it('has what they agreed on themselves at the end', () => {
    const additions = [{ side: 'seller', text: 'Without the basket' }] as const;

    expect(clausesOf(createContract({ additions })).at(-1)).toEqual({
      title: 'What they agreed on as well',
      sentences: [{ text: 'Without the basket' }],
    });
  });

  const titlesOf = (changes: Partial<SalesContract>) =>
    clausesOf(createContract(changes)).map(({ title }) => title);

  const readText = (changes: Partial<SalesContract>) =>
    clausesOf(createContract(changes))
      .flatMap(({ sentences }: Clause) => sentences.map(({ text }) => text))
      .join('\n');
});
