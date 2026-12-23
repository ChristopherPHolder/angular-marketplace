import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { NextTierWidget } from '../next-tier-widget/next-tier-widget';

describe(NextTierWidget, () => {
  it('has a row for each, below one that names the columns', async () => {
    mountNextTier();

    expect(await screen.findAllByRole('columnheader')).toHaveLength(3);
    await expect.poll(() => screen.getAllByRole('row').length).toBe(5);
  });

  it('says what matters', async () => {
    mountNextTier();

    expect((await screen.findAllByText('Standard')).length).toBeGreaterThan(0);
  });

  function mountNextTier(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(NextTierWidget);
  }
});
