import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { VisibilityTipsWidget } from '../visibility-tips-widget/visibility-tips-widget';

describe(VisibilityTipsWidget, () => {
  it('opens what somebody wants to read', async () => {
    mountVisibilityTips();
    const heading = await screen.findByText('Say what it is first');
    expect(heading.closest('details')?.open).toBe(false);

    await userEvent.click(heading);

    await expect.poll(() => heading.closest('details')?.open).toBe(true);
  });

  it('says what matters', async () => {
    mountVisibilityTips();

    expect(
      (await screen.findAllByText('Show it from every side')).length,
    ).toBeGreaterThan(0);
  });

  function mountVisibilityTips(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(VisibilityTipsWidget);
  }
});
