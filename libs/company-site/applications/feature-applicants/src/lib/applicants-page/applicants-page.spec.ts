import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  HiringSeed,
  provideHiringFakes,
} from '@marketplace/company-site/applications/testing';
import { jobApplicationMother } from '@marketplace/entities/job-application/testing';
import { ApplicantsPage } from './applicants-page';

const ago = (days: number) =>
  new Date(Date.now() - days * 86_400_000).toISOString();
const JUNO = jobApplicationMother.build({
  id: 'demo:1',
  name: 'Juno Hale',
  status: 'new',
  updatedAt: ago(2),
});
const ODA = jobApplicationMother.build({
  id: 'demo:2',
  name: 'Oda Finch',
  status: 'screening',
  updatedAt: ago(20),
});

describe(ApplicantsPage, () => {
  it('has whoever waits longest on top', async () => {
    await openPage({ applications: [JUNO, ODA] });

    expect(await screen.findByText('20 days')).toBeInstanceOf(HTMLElement);
    expect(readNames()).toEqual(['Oda Finch', 'Juno Hale']);
  });

  it('only shows some, and keeps that in the address', async () => {
    await openPage({ applications: [JUNO, ODA] }, '?status=new');

    await screen.findByRole('link', { name: 'Juno Hale' });
    expect(readNames()).toEqual(['Juno Hale']);
  });

  it('finds somebody by their name', async () => {
    await openPage({ applications: [JUNO, ODA] });
    await screen.findByRole('link', { name: 'Oda Finch' });

    await userEvent.type(screen.getByRole('searchbox'), 'juno{Enter}');

    await expect.poll(readNames).toEqual(['Juno Hale']);
    expect(TestBed.inject(Router).url).toContain('q=juno');
  });

  it('says so when nobody has applied', async () => {
    await openPage({ applications: [] });

    expect(await screen.findByText('Nobody has applied yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  const readNames = () =>
    screen.getAllByRole('rowheader').map((name) => name.textContent?.trim());

  async function openPage(seed: HiringSeed, query = '') {
    TestBed.configureTestingModule({
      providers: [
        provideHiringFakes(seed),
        provideRouter([{ path: 'page', component: ApplicantsPage }]),
      ],
    });
    await RouterTestingHarness.create(`/page${query}`);
  }
});
