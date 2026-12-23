/** The accounts and auctions of the company, by the names other things call them. */
export const LEDGER_ACCOUNTS = [
  ['1200', 'Bank', 'asset'],
  ['1400', 'Money customers owe', 'asset'],
  ['1600', 'Money we owe', 'liability'],
  ['2000', 'Capital', 'equity'],
  ['4000', 'Sales of goods', 'income'],
  ['4400', 'Fees from sellers', 'income'],
  ['6000', 'Wages', 'expense'],
  ['6300', 'Rent', 'expense'],
  ['6700', 'Shipping', 'expense'],
  ['6900', 'Bank fees', 'expense'],
] as const;

export const AUCTION_SALES = [
  'Furniture of three houses',
  'Old maps and prints',
  'Clocks and watches',
  'Toys from the attic',
  'Lamps and glass',
  'Workshop tools',
  'Bicycles and boats',
  'Books by the metre',
  'Garden pieces',
] as const;
