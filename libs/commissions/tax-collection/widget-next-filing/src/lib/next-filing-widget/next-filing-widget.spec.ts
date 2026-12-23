import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { NextFilingWidget } from '../next-filing-widget/next-filing-widget';

describe(NextFilingWidget, () => {
  it('has a row for each, below one that names the columns', async () => {
    mountNextFiling();

    expect(await screen.findAllByRole('columnheader')).toHaveLength(3);
    await expect.poll(() => screen.getAllByRole('row').length).toBe(4);
  });

  it('says what matters', async () => {
    mountNextFiling();

    expect((await screen.findAllByText('Germany')).length).toBeGreaterThan(0);
  });

  function mountNextFiling(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(NextFilingWidget);
  }
});
