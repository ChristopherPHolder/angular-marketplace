import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { rentalTitle } from '@marketplace/entities/rental/model';
import {
  RentalRepositoryFake,
  rentalMother,
} from '@marketplace/entities/rental/testing';
import {
  HandoversSeed,
  provideHandoversFakes,
} from '@marketplace/rentals/handovers/testing';
import { HandoverPunctualityPage } from '../handover-punctuality-page/handover-punctuality-page';

describe(HandoverPunctualityPage, () => {
  it('shows the newest', async () => {
    openPage({ rentals: [rentalMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          rentalTitle(rentalMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ rentals: rentalMother.list(3, { status: 'reserved' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Reserved')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ rentals: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(rentalTitle(rentalMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Handovers today/ })
      ).getAttribute('href'),
    ).toBe('/wheels/rentals/handovers');
  });

  function openPage(seed: HandoversSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideHandoversFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(RentalRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(HandoverPunctualityPage);
    return fake;
  }
});
