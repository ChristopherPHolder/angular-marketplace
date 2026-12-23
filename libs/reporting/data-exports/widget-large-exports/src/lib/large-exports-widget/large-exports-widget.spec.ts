import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { LargeExportsWidget } from '../large-exports-widget/large-exports-widget';

describe(LargeExportsWidget, () => {
  it('has a row for each, below one that names the columns', async () => {
    mountLargeExports();

    expect(await screen.findAllByRole('columnheader')).toHaveLength(3);
    await expect.poll(() => screen.getAllByRole('row').length).toBe(4);
  });

  it('says what matters', async () => {
    mountLargeExports();

    expect(
      (await screen.findAllByText('All orders of the year')).length,
    ).toBeGreaterThan(0);
  });

  function mountLargeExports(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(LargeExportsWidget);
  }
});
