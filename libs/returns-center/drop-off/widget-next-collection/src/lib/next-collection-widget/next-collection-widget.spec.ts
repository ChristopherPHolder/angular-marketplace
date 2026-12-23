import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  DropOffSeed,
  provideDropOffFakes,
} from '@marketplace/returns-center/drop-off/testing';
import { NextCollectionWidget } from '../next-collection-widget/next-collection-widget';

describe(NextCollectionWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountNextCollection();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText('Have returns ready before the next collection.', {
          exact: false,
        }),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountNextCollection();

    const link = await screen.findByRole('link', {
      name: 'See drop-off places',
    });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/returns-center/drop-off');
  });

  it('says what matters', async () => {
    mountNextCollection();

    expect(
      (
        await screen.findAllByText(
          'Have returns ready before the next collection.',
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountNextCollection({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: DropOffSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDropOffFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(NextCollectionWidget);
  }
});
