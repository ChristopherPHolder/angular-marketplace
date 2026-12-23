import { readCompany } from './read-company';
import { companyWords, selectCompanies } from './select-companies';
import type { Company } from './company';

const company: Company = {
  id: 'demo:1',
  status: 'prospect',
  name: 'Brookhaven Clinics',
  number: 'K-301',
  industry: 'health',
  contactId: 'demo:1',
  contactName: 'Somebody',
  memberIds: ['demo:1'],
  city: 'Eastmere',
  since: '2026-03-09T12:00:00Z',
};

describe(readCompany, () => {
  it('reads what we send, and nothing else', () => {
    expect(readCompany({ ...company, surprise: true })).toEqual(company);
  });

  it('refuses it without name', () => {
    expect(readCompany({ ...company, name: undefined })).toBeUndefined();
    expect(readCompany({ ...company, status: 'made-up' })).toBeUndefined();
    expect(readCompany('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readCompany({ ...company, taxNumber: Symbol() })).toEqual(company);
  });
});

describe(selectCompanies, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...company, id: `demo:${id}` }));
    const all = [company, ...others];

    expect(companyWords(company)).toContain('Brookhaven Clinics');
    expect(
      selectCompanies(all, { text: 'brookhaven', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectCompanies(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectCompanies(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
