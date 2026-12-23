import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  LOYALTY_PATH,
  LoyaltySeed,
  loyaltyAnswer,
  provideLoyaltyFakes,
} from '@marketplace/account/loyalty/testing';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { MembershipPage } from './membership-page';

describe(MembershipPage, () => {
  it('shows the level, and what the next one brings', async () => {
    openPage();

    expect(
      await screen.findByText('200 more points until “Gold”'),
    ).toBeTruthy();
    const row = screen
      .getAllByRole('row')
      .find((one) => one.textContent?.includes('Free delivery'));
    const [blue, gold] = within(row as HTMLElement).getAllByRole('cell');
    expect(within(blue).queryByRole('img')).toBeNull();
    expect(within(gold).getByRole('img', { name: 'Included' })).toBeTruthy();
  });

  it('knows where points come from and when they go', async () => {
    openPage();

    expect(await screen.findByText(/Order M-1001/)).toBeTruthy();
    expect(screen.getByText('+300')).toBeTruthy();
    expect(screen.getByText(/300 of them are lost after/)).toBeTruthy();
  });

  it('invites somebody who has no points yet', async () => {
    openPage({ points: 0 });

    expect(
      await screen.findByText('Your first order brings your first points.'),
    ).toBeTruthy();
  });

  it('can be tried again', async () => {
    openPage();
    const api = TestBed.inject(ApiClientFake);
    api.fail('GET', LOYALTY_PATH);
    const retry = await screen.findByRole('button', { name: 'Try again' });

    api.onGet(LOYALTY_PATH, loyaltyAnswer());
    await userEvent.click(retry);

    expect(await screen.findByText(/Order M-1001/)).toBeTruthy();
  });

  function openPage(seed?: LoyaltySeed) {
    TestBed.configureTestingModule({ providers: [provideLoyaltyFakes(seed)] });
    TestBed.createComponent(MembershipPage);
  }
});
