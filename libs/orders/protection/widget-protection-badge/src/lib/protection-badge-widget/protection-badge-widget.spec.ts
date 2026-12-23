import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ProtectionBadgeWidget } from '../protection-badge-widget/protection-badge-widget';

describe(ProtectionBadgeWidget, () => {
  it('names everything that was checked', async () => {
    mountProtectionBadge();

    expect(await screen.findAllByRole('listitem')).toHaveLength(3);
  });

  it('explains what a promise means', async () => {
    mountProtectionBadge();

    expect(
      await screen.findByText(
        'Tell us when it isn’t there a day after it was promised.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountProtectionBadge();

    expect(
      (await screen.findAllByText('It comes, or you get your money back'))
        .length,
    ).toBeGreaterThan(0);
  });

  function mountProtectionBadge(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(ProtectionBadgeWidget);
  }
});
