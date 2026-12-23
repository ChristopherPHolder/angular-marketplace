import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ProgramTermsSeed,
  provideProgramTermsFakes,
} from '@marketplace/rewards/program-terms/testing';
import { ComplaintsWidget } from '../complaints-widget/complaints-widget';

describe(ComplaintsWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountComplaints();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText(
          'Members ask about the terms. Check that they are clear.',
          { exact: false },
        ),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountComplaints();

    const link = await screen.findByRole('link', { name: 'Open the terms' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/rewards/program-terms');
  });

  it('says what matters', async () => {
    mountComplaints();

    expect(
      (
        await screen.findAllByText(
          'Members ask about the terms. Check that they are clear.',
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountComplaints({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ProgramTermsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideProgramTermsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ComplaintsWidget);
  }
});
