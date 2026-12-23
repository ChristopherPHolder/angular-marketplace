import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { claimMother } from '@marketplace/entities/claim/testing';
import { provideDisputesFakes } from '@marketplace/operations/disputes/testing';
import { DisputesPage } from './disputes-page';

const HOUR = 3_600_000;
const inHours = (hours: number) =>
  new Date(Date.now() + hours * HOUR).toISOString();

const CLAIMS = [
  claimMother.build({
    id: 'demo:1',
    subject: 'It never came',
    status: 'escalated',
    answerBy: inHours(72),
  }),
  claimMother.build({
    id: 'demo:2',
    subject: 'A corner is broken',
    status: 'waiting-for-seller',
    answerBy: inHours(5),
  }),
];

describe(DisputesPage, () => {
  it('starts with what has to be answered first', async () => {
    await mountPage();

    expect(subjects()).toEqual(['A corner is broken', 'It never came']);
    expect(screen.getByRole('row', { name: /A corner/ }).textContent).toContain(
      'Urgent',
    );
  });

  it('shows only what we have to decide', async () => {
    await mountPage();

    await userEvent.click(screen.getByRole('radio', { name: 'Ours' }));

    await expect.poll(subjects).toEqual(['It never came']);
  });

  it('hides the rules from people who only look', async () => {
    await mountPage(['operations.disputes.view']);

    expect(screen.queryByRole('link', { name: 'Rules' })).toBeNull();
  });

  async function mountPage(permissions?: readonly string[]): Promise<void> {
    TestBed.configureTestingModule({
      providers: [
        provideDisputesFakes({ claims: CLAIMS, permissions }),
        provideRouter([{ path: '', component: DisputesPage }]),
      ],
    });
    await RouterTestingHarness.create('/');
    await screen.findByRole('table', { name: 'Disputes' });
  }

  const subjects = () =>
    within(screen.getByRole('table'))
      .getAllByRole('link')
      .map((one) => one.textContent);
});
