import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ApiClientFake } from '@marketplace/core/api/testing';
import {
  FRAUD_PATH,
  fraudMother,
  provideFraudFakes,
} from '@marketplace/operations/fraud/testing';
import { FraudCasePage } from './fraud-case-page';

const NIA = fraudMother.file({ id: 'demo:1', name: 'Nia Holt' });

describe(FraudCasePage, () => {
  it('says what speaks against somebody', async () => {
    await mountPage();

    expect(screen.getByText('A lot speaks against it')).toBeTruthy();
    expect(screen.getAllByText('Several accounts, one card')).not.toEqual([]);
    expect(screen.getByRole('table', { name: 'Their payments' })).toBeTruthy();
  });

  it('is looked after by one person at a time', async () => {
    await mountPage();

    await userEvent.click(screen.getByRole('button', { name: 'I’ll do it' }));
    await expect(
      screen.findByText('You look after this.'),
    ).resolves.toBeInstanceOf(HTMLElement);

    await userEvent.click(screen.getByRole('button', { name: 'Give it back' }));
    await expect(
      screen.findByText('Nobody looks after this yet.'),
    ).resolves.toBeInstanceOf(HTMLElement);
  });

  it('blocks an account, and says why', async () => {
    const { api } = await mountPage();

    await userEvent.click(
      screen.getByRole('button', { name: 'Block the account' }),
    );
    await userEvent.click(
      screen.getByRole('radio', { name: 'The card isn’t theirs' }),
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Block the account' }),
    );

    await expect(screen.findByText('Blocked')).resolves.toBeInstanceOf(
      HTMLElement,
    );
    expect(
      api.writes.find(
        ({ path }) => path === `${FRAUD_PATH}/cases/demo%3A1/decisions`,
      )?.body,
    ).toEqual({
      verdict: 'block',
      reason: 'The bank says that the card was stolen.',
    });
  });

  it('decides nothing for people who only look', async () => {
    await mountPage(['operations.fraud.view']);

    expect(screen.queryByRole('button', { name: /Block|I’ll/ })).toBeNull();
  });

  async function mountPage(permissions?: readonly string[]) {
    TestBed.configureTestingModule({
      providers: [
        provideFraudFakes({ files: [NIA], permissions }),
        provideRouter([
          { path: 'fraud-case/:id', component: FraudCasePage },
          { path: '**', children: [] },
        ]),
      ],
    });
    await RouterTestingHarness.create('/fraud-case/demo:1');
    await screen.findByRole('heading', { name: 'Nia Holt' });
    return { api: TestBed.inject(ApiClientFake) };
  }
});
