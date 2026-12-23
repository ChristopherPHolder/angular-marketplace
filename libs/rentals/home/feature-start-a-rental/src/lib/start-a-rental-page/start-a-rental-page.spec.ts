import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { RentalRepositoryFake } from '@marketplace/entities/rental/testing';
import { provideHomeFakes } from '@marketplace/rentals/home/testing';
import { StartARentalPage } from '../start-a-rental-page/start-a-rental-page';

describe(StartARentalPage, () => {
  it('sends what was filled in', async () => {
    openPage();
    await fillInForm({
      From: '2026-04-02',
      Until: '2026-04-02',
      Price: 5,
      Deposit: 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Start the rental' }),
    );

    expect(await screen.findByText('The rental is started.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(TestBed.inject(RentalRepositoryFake).getRentals()).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Start the rental' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(TestBed.inject(RentalRepositoryFake).getRentals()).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    openPage();
    TestBed.inject(RentalRepositoryFake).refuse(503);
    await fillInForm({
      From: '2026-04-02',
      Until: '2026-04-02',
      Price: 5,
      Deposit: 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Start the rental' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideHomeFakes({ rentals: [] }),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(StartARentalPage);
  }
});
