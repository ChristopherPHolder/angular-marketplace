import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideHomeFakes } from '@marketplace/contract-pricing/home/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PriceListRepositoryFake } from '@marketplace/entities/price-list/testing';
import { CreateAPriceListPage } from '../create-a-price-list-page/create-a-price-list-page';

describe(CreateAPriceListPage, () => {
  it('sends what was filled in', async () => {
    openPage();
    await fillInForm({
      Name: 'Harbour',
      'Off the list price': 5,
      'Valid from': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Create it' }),
    );

    expect(
      await screen.findByText('The list is created. Add prices next.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      TestBed.inject(PriceListRepositoryFake).getPriceLists(),
    ).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Create it' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(TestBed.inject(PriceListRepositoryFake).getPriceLists()).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    openPage();
    TestBed.inject(PriceListRepositoryFake).refuse(503);
    await fillInForm({
      Name: 'Harbour',
      'Off the list price': 5,
      'Valid from': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Create it' }),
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
        provideHomeFakes({ priceLists: [] }),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(CreateAPriceListPage);
  }
});
