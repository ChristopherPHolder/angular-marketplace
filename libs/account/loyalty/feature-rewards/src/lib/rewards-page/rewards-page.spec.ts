import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  LOYALTY_PATH,
  loyaltyAnswer,
  provideLoyaltyFakes,
} from '@marketplace/account/loyalty/testing';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { RewardsPage } from './rewards-page';

const MUG = `${LOYALTY_PATH}/rewards/mug`;

describe(RewardsPage, () => {
  it('gives a code for points', async () => {
    const { api } = openPage();
    api.onPost(
      MUG,
      loyaltyAnswer({
        points: 100,
        vouchers: [
          {
            rewardId: 'mug',
            name: 'A mug',
            code: 'LAMP-2026',
            at: '2026-03-09T12:00:00Z',
          },
        ],
      }),
    );

    await takeMug();

    expect(await screen.findByText('LAMP-2026')).toBeTruthy();
    expect(await screen.findByText('100')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Yes, take it' })).toBeNull();
  });

  it('says so when the points were spent somewhere else', async () => {
    const { api } = openPage();
    api.fail('POST', MUG, 409);

    await takeMug();

    expect(
      await screen.findByText(
        'You don’t have enough points for that any more.',
      ),
    ).toBeTruthy();
  });

  it('asks about one reward at a time', async () => {
    openPage(1000);
    await userEvent.click(
      await screen.findByRole('button', { name: 'Take: A mug' }),
    );

    await userEvent.click(
      screen.getByRole('button', { name: 'Take: A tenth off' }),
    );

    expect(
      await screen.findAllByRole('button', { name: 'Yes, take it' }),
    ).toHaveLength(1);
  });

  function openPage(points?: number) {
    TestBed.configureTestingModule({
      providers: [provideLoyaltyFakes(points ? { points } : {})],
    });
    TestBed.createComponent(RewardsPage);
    return { api: TestBed.inject(ApiClientFake) };
  }

  async function takeMug() {
    await userEvent.click(
      await screen.findByRole('button', { name: 'Take: A mug' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Yes, take it' }),
    );
  }
});
