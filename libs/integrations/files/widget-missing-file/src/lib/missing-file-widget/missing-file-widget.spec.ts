import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  FilesSeed,
  provideFilesFakes,
} from '@marketplace/integrations/files/testing';
import { MissingFileWidget } from '../missing-file-widget/missing-file-widget';

describe(MissingFileWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountMissingFile();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText('The nightly price file has not arrived.', {
          exact: false,
        }),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountMissingFile();

    const link = await screen.findByRole('link', { name: 'Check the files' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/integrations/files');
  });

  it('says what matters', async () => {
    mountMissingFile();

    expect(
      (
        await screen.findAllByText('The nightly price file has not arrived.', {
          exact: false,
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountMissingFile({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: FilesSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideFilesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(MissingFileWidget);
  }
});
