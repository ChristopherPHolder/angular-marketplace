import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { UpcomingFeeChangesWidget } from '../upcoming-fee-changes-widget/upcoming-fee-changes-widget';

describe(UpcomingFeeChangesWidget, () => {
  it('opens what somebody wants to read', async () => {
    mountUpcomingFeeChanges();
    const heading = await screen.findByText('Featured listings');
    expect(heading.closest('details')?.open).toBe(false);

    await userEvent.click(heading);

    await expect.poll(() => heading.closest('details')?.open).toBe(true);
  });

  it('says what matters', async () => {
    mountUpcomingFeeChanges();

    expect((await screen.findAllByText('Auctions')).length).toBeGreaterThan(0);
  });

  function mountUpcomingFeeChanges(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(UpcomingFeeChangesWidget);
  }
});
