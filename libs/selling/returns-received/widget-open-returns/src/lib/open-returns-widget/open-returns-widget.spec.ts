import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideWidget } from '@marketplace/core/widgets/util';
import { Claim } from '@marketplace/entities/claim/model';
import { claimMother } from '@marketplace/entities/claim/testing';
import { provideReturnsReceivedFakes } from '@marketplace/selling/returns-received/testing';
import { OpenReturnsWidget } from './open-returns-widget';

describe(OpenReturnsWidget, () => {
  it('shows only what the seller has to answer', async () => {
    mountReturns([
      claim('Broken lamp', 'open'),
      claim('Torn cover', 'waiting-for-buyer'),
    ]);

    expect(
      await screen.findByRole('link', { name: 'Broken lamp' }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('Torn cover')).toBeNull();
  });

  it('leads to all when there are more', async () => {
    mountReturns([claim('Broken lamp', 'open'), claim('Torn cover', 'open')], {
      most: 1,
    });

    expect(
      await screen.findByRole('link', { name: 'See all 2' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('is happy when nothing waits', async () => {
    mountReturns([]);

    expect(await screen.findByText('Everybody is happy')).toBeInstanceOf(
      HTMLElement,
    );
  });

  const claim = (subject: string, status: Claim['status']): Claim =>
    claimMother.build({ id: `demo:${subject}`, subject, status });

  function mountReturns(claims: readonly Claim[], options = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideReturnsReceivedFakes({ claims }),
        provideWidget({ options, context: {} }),
      ],
    });
    TestBed.createComponent(OpenReturnsWidget);
  }
});
