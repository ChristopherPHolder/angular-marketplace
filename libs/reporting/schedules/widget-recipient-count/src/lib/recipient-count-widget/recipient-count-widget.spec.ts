import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  NotificationRepositoryFake,
  notificationMother,
} from '@marketplace/entities/notification/testing';
import {
  SchedulesSeed,
  provideSchedulesFakes,
} from '@marketplace/reporting/schedules/testing';
import { RecipientCountWidget } from '../recipient-count-widget/recipient-count-widget';

describe(RecipientCountWidget, () => {
  it('names the groups and what they come to', async () => {
    mountRecipientCount();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountRecipientCount({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountRecipientCount({
      seed: { notifications: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing was sent');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRecipientCount({ seed: { notifications: [] } });

    const words = await screen.findByText('Nothing was sent');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRecipientCount({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountRecipientCount({
    seed = { notifications: notificationMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SchedulesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSchedulesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(NotificationRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RecipientCountWidget);
    return repository;
  }
});
