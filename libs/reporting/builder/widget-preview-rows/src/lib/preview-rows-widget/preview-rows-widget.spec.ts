import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { PreviewRowsWidget } from '../preview-rows-widget/preview-rows-widget';

describe(PreviewRowsWidget, () => {
  it('has a row for each, below one that names the columns', async () => {
    mountPreviewRows();

    expect(await screen.findAllByRole('columnheader')).toHaveLength(3);
    await expect.poll(() => screen.getAllByRole('row').length).toBe(5);
  });

  it('says what matters', async () => {
    mountPreviewRows();

    expect((await screen.findAllByText('North')).length).toBeGreaterThan(0);
  });

  function mountPreviewRows(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(PreviewRowsWidget);
  }
});
