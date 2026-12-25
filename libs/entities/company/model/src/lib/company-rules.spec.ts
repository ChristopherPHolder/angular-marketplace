import type { Company } from './company';
import { companyProblem, mayActForCompany } from './company-rules';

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
const create = (changes: Partial<Company> = {}): Company => ({
  ...company,
  ...changes,
});

describe('the rules of a company', () => {
  it('is spoken for by its own people', () => {
    const company = create({
      status: 'active',
      memberIds: ['demo:1', 'demo:4'],
    });

    expect(mayActForCompany(company, 'demo:4')).toBe(true);
    expect(mayActForCompany(company, 'demo:5')).toBe(false);
    expect(mayActForCompany({ ...company, status: 'ended' }, 'demo:4')).toBe(
      false,
    );
  });

  it('has a contact we can reach', () => {
    const company = create({
      status: 'active',
      contactId: 'demo:1',
      memberIds: ['demo:4'],
    });

    expect(companyProblem(company)).toBe(
      'The contact has to be one of their people',
    );
    expect(companyProblem({ ...company, status: 'prospect' })).toBeUndefined();
    expect(
      companyProblem({ ...company, memberIds: ['demo:1', 'demo:1'] }),
    ).toBe('Somebody is in there twice');
  });
});
