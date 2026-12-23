import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  fraudMother,
  provideFraudFakes,
} from '@marketplace/operations/fraud/testing';
import { FraudAlertsPage } from './fraud-alerts-page';

const FILES = [
  fraudMother.file({ name: 'Ada Vale', score: 60 }),
  fraudMother.file({ name: 'Milo Brandt', score: 95, handledById: 'demo:3' }),
  fraudMother.file({ name: 'Otto Lind', score: 70, status: 'watched' }),
];

describe(FraudAlertsPage, () => {
  it('has the worst on top, with the reasons', async () => {
    await mountPage();

    expect(names()).toEqual(['Milo Brandt', 'Otto Lind', 'Ada Vale']);
    expect(
      screen.getByRole('row', { name: /Milo Brandt/ }).textContent,
    ).toContain('Several accounts, one card');
  });

  it('shows only those that are watched', async () => {
    await mountPage();

    await userEvent.click(screen.getByRole('radio', { name: 'Watched' }));

    await expect.poll(names).toEqual(['Otto Lind']);
  });

  it('finds somebody by name', async () => {
    await mountPage();

    await userEvent.type(screen.getByRole('searchbox'), 'ada');

    await expect.poll(names).toEqual(['Ada Vale']);
  });

  it('hides the rules from people who only look', async () => {
    await mountPage(['operations.fraud.view']);

    expect(screen.queryByRole('link', { name: 'Rules' })).toBeNull();
  });

  async function mountPage(permissions?: readonly string[]): Promise<void> {
    TestBed.configureTestingModule({
      providers: [
        provideFraudFakes({ files: FILES, permissions }),
        provideRouter([{ path: '', component: FraudAlertsPage }]),
      ],
    });
    await RouterTestingHarness.create('/');
    await screen.findByRole('table', { name: 'Fraud alerts' });
  }

  const names = () =>
    within(screen.getByRole('table'))
      .getAllByRole('link')
      .map((one) => one.textContent);
});
