import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  BookingRepositoryFake,
  bookingMother,
} from '@marketplace/entities/booking/testing';
import {
  WebinarsSeed,
  provideWebinarsFakes,
} from '@marketplace/learning/webinars/testing';
import { NextWebinarWidget } from '../next-webinar-widget/next-webinar-widget';

describe(NextWebinarWidget, () => {
  it('counts down to the next one', async () => {
    mountNextWebinar();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountNextWebinar({ seed: { bookings: [] }, options: { whenEmpty: 'say' } });

    expect(await screen.findByText('No webinar is planned')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountNextWebinar({
      seed: { bookings: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No webinar is planned');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNextWebinar({ seed: { bookings: [] } });

    const words = await screen.findByText('No webinar is planned');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNextWebinar({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountNextWebinar({
    seed = {
      bookings: [
        bookingMother.build({
          id: 'demo:1',
          status: 'confirmed',
          startsAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: WebinarsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideWebinarsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(BookingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NextWebinarWidget);
    return repository;
  }
});
