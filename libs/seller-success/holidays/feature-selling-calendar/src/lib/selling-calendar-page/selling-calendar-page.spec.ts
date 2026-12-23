import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { sellerTitle } from '@marketplace/entities/seller/model';
import {
  SellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import {
  HolidaysSeed,
  provideHolidaysFakes,
} from '@marketplace/seller-success/holidays/testing';
import { SellingCalendarPage } from '../selling-calendar-page/selling-calendar-page';

describe(SellingCalendarPage, () => {
  it('shows the newest', async () => {
    openPage({ sellers: [sellerMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          sellerTitle(sellerMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ sellers: sellerMother.list(3, { status: 'pending' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Waiting for approval')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ sellers: [] });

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
      (await screen.findAllByText(sellerTitle(sellerMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Closures/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/seller-success/holidays');
  });

  function openPage(seed: HolidaysSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideHolidaysFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(SellerRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(SellingCalendarPage);
    return fake;
  }
});
