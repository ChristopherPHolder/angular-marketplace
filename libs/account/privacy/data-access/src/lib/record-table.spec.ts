import { recordTable } from './record-table';

describe(recordTable, () => {
  it('has a column for everything one of them knows', () => {
    expect(
      recordTable([
        { id: '1', total: { amount: 12.5, currency: 'EUR' } },
        { id: '2', note: 'Hi there', tags: ['a', 'b'] },
      ]).split('\r\n'),
    ).toEqual([
      'id,total.amount,total.currency,note,tags',
      '1,12.5,EUR,,',
      '2,,,Hi there,"[""a"",""b""]"',
    ]);
  });
});
