import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { NotificationRule } from '@marketplace/core/configuration/util';
import { StudioDraft } from '@marketplace/studio/markets/data-access';
import {
  StudioBackendFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { NotificationRulesPage } from './notification-rules-page';

describe(NotificationRulesPage, () => {
  it('saves where a message appears', async () => {
    openPage([{ topic: 'order.placed', show: 'banner' }]);

    await choose('Outbid', 'Nothing');
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the draft' }),
    );

    await expect
      .poll(() => TestBed.inject(StudioBackendFake).saved.notifications)
      .toEqual([
        { topic: 'order.placed', show: 'banner' },
        { topic: 'auction.outbid', show: 'nothing' },
      ]);
  });

  it('shows a short message when a market says nothing', async () => {
    openPage([]);

    const placed = await screen.findByRole('combobox', { name: 'Placed' });

    expect(placed).toHaveProperty('value', 'toast');
  });

  it.each<[readonly NotificationRule[]]>([
    [[]],
    [
      [
        { topic: 'order.placed', show: 'toast' },
        { topic: 'auction.outbid', show: 'inbox' },
      ],
    ],
  ])('is no change to choose something back, from %j', async (rules) => {
    openPage(rules);
    const draft = TestBed.inject(StudioDraft);

    await choose('Placed', 'Nothing');
    await screen.findByText('Not published yet');
    await choose(/Placed/, 'A short message');

    expect(draft.isEdited('notifications')).toBe(false);
  });

  async function choose(topic: string | RegExp, place: string) {
    await userEvent.selectOptions(
      await screen.findByRole('combobox', { name: topic }),
      place,
    );
  }

  function openPage(notifications: readonly NotificationRule[]) {
    TestBed.configureTestingModule({
      providers: [
        provideMarketsFakes({ configuration: { notifications } }),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(NotificationRulesPage);
  }
});
