import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { bookingTitle } from '@marketplace/entities/booking/model';
import {
  BookingRepositoryFake,
  bookingMother,
} from '@marketplace/entities/booking/testing';
import {
  ViewingsSeed,
  provideViewingsFakes,
} from '@marketplace/listing/viewings/testing';
import { ViewingReminderOptions } from '../viewing-reminder-options';
import { ViewingReminderSettings } from '../viewing-reminder-settings/viewing-reminder-settings';
import { ViewingReminderWidget } from '../viewing-reminder-widget/viewing-reminder-widget';

const booking = bookingMother.build({
  id: 'demo:1',
  status: 'confirmed',
  kind: 'viewing',
  startsAt: '2030-05-04T10:00:00Z',
  endsAt: '2030-05-04T10:30:00Z',
});

describe(ViewingReminderWidget, () => {
  it('says how far it is', async () => {
    mountViewingReminder({ design: 'way' });

    expect(await screen.findByText('Step 2 of 3')).toBeInstanceOf(HTMLElement);
  });

  it('says what happens next', async () => {
    mountViewingReminder();

    expect(
      await screen.findByText(
        'Bring your ID, and take your time. You don’t have to decide there.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  it.each(['compact', 'card', 'one-line'])(
    'names its state as “%s”',
    async (design) => {
      mountViewingReminder({ design });

      expect(await screen.findByText('Confirmed')).toBeInstanceOf(HTMLElement);
    },
  );

  it('disappears when there is nothing to show', async () => {
    mountViewingReminder({ seed: { bookings: [] } });

    const words = await screen.findByText('You have no viewings coming up');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountViewingReminder({
      seed: { bookings: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('You have no viewings coming up');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountViewingReminder({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['full', 'compact', 'card', 'way', 'one-line'])(
    'says what matters as “%s”',
    async (design) => {
      mountViewingReminder({ design });

      expect(
        (await screen.findAllByText(bookingTitle(booking))).length,
      ).toBeGreaterThan(0);
    },
  );

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountViewingReminder({
    seed = { bookings: [booking] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ViewingsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideViewingsFakes(seed),
        provideRouter([]),
      ],
    });
    const repository = TestBed.inject(BookingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ViewingReminderWidget);
    return repository;
  }

  function mountSettings(options: Partial<ViewingReminderOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<ViewingReminderOptions>) => void>();
    TestBed.createComponent(ViewingReminderSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
