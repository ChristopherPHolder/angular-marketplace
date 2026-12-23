import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { lotTitle } from '@marketplace/entities/lot/model';
import {
  LotRepositoryFake,
  lotMother,
} from '@marketplace/entities/lot/testing';
import { LiveSeed, provideLiveFakes } from '@marketplace/saleroom/live/testing';
import { AuctioneerDeskPage } from '../auctioneer-desk-page/auctioneer-desk-page';

describe(AuctioneerDeskPage, () => {
  it('shows the newest', async () => {
    openPage({ lots: [lotMother.build({ id: 'demo:3' })] });

    expect(
      (await screen.findAllByText(lotTitle(lotMother.build({ id: 'demo:3' }))))
        .length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ lots: lotMother.list(3, { status: 'draft' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Being described')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ lots: [] });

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
      (await screen.findAllByText(lotTitle(lotMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Live saleroom/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/saleroom/live');
  });

  function openPage(seed: LiveSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideLiveFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(LotRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(AuctioneerDeskPage);
    return fake;
  }
});
