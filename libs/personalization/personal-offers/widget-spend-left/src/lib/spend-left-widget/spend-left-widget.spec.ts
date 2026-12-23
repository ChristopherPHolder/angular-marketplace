import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { SpendLeftWidget } from '../spend-left-widget/spend-left-widget';

describe(SpendLeftWidget, () => {
  it('names every fact', async () => {
    mountSpendLeft();

    expect(await screen.findAllByRole('rowheader')).toHaveLength(3);
  });

  it('says what matters', async () => {
    mountSpendLeft();

    expect(
      (await screen.findAllByText('Budget this month')).length,
    ).toBeGreaterThan(0);
  });

  function mountSpendLeft(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(SpendLeftWidget);
  }
});
