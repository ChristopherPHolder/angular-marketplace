import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  PRIVACY_PATH,
  PrivacySeed,
  providePrivacyFakes,
} from '@marketplace/account/privacy/testing';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { DeleteAccountPage } from './delete-account-page';

const CLOSING = {
  askedAt: '2026-03-09T12:00:00Z',
  closesAt: '2026-04-08T12:00:00Z',
};

describe(DeleteAccountPage, () => {
  it('closes an account once somebody said that they know', async () => {
    const api = openPage();
    api.onPost(`${PRIVACY_PATH}/closing`, { open: [], closing: CLOSING });
    await userEvent.selectOptions(
      await screen.findByRole('combobox', { name: /Why are you leaving/ }),
      'I don’t need it any more',
    );

    await press('Delete my account');
    expect(api.writes).toEqual([]);
    await userEvent.click(screen.getByRole('checkbox', { name: /I know/ }));
    await press('Delete my account');

    expect(await screen.findByText(/Your account closes on/)).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([{ body: { reason: 'not-needed' } }]);
  });

  it('gives it back to somebody who changed their mind', async () => {
    const api = openPage({ closing: { open: [], closing: CLOSING } });
    api.onDelete(`${PRIVACY_PATH}/closing`, () => {
      api.onGet(`${PRIVACY_PATH}/closing`, { open: [] });
    });

    await press('Keep my account');

    expect(
      await screen.findByRole('heading', { name: 'What goes' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('leads to what has to end first', async () => {
    openPage({ closing: { open: [{ kind: 'order', count: 2 }] } });

    const link = await screen.findByRole('link', { name: 'Orders' });

    expect(link.getAttribute('href')).toBe('/wheels/orders/history');
    expect(
      screen.queryByRole('button', { name: 'Delete my account' }),
    ).toBeNull();
  });

  it('asks who it is first, and again when that was too long ago', async () => {
    const api = openPage();
    api.fail('POST', `${PRIVACY_PATH}/closing`, 403);
    await userEvent.click(
      await screen.findByRole('checkbox', { name: /I know/ }),
    );

    await press('Delete my account');

    expect(
      await screen.findByRole('button', { name: 'Confirm that it’s you' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const press = async (name: string) =>
    userEvent.click(await screen.findByRole('button', { name }));

  function openPage(seed: PrivacySeed = {}) {
    TestBed.configureTestingModule({ providers: [providePrivacyFakes(seed)] });
    TestBed.createComponent(DeleteAccountPage);
    return TestBed.inject(ApiClientFake);
  }
});
