import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  FeesRulesSeed,
  provideFeesRulesFakes,
} from '@marketplace/rules-engine/fees-rules/testing';
import { ComplaintsWidget } from '../complaints-widget/complaints-widget';

describe(ComplaintsWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountComplaints();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText('Check the fees that buyers complain about.', {
          exact: false,
        }),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountComplaints();

    const link = await screen.findByRole('link', { name: 'Review fees' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/rules-engine/fees-rules');
  });

  it('says what matters', async () => {
    mountComplaints();

    expect(
      (
        await screen.findAllByText(
          'Check the fees that buyers complain about.',
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountComplaints({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: FeesRulesSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideFeesRulesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ComplaintsWidget);
  }
});
