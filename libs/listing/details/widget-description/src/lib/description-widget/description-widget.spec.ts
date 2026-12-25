import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { provideDetailsFakes } from '@marketplace/listing/details/testing';
import { DescriptionWidget } from '../description-widget/description-widget';

const listing = listingMother.build({
  id: 'demo:1',
  description: [
    'Bought in spring and looked after ever since.',
    'It comes with everything it had when it was new.',
  ].join('\n\n'),
});

describe(DescriptionWidget, () => {
  it('shows the rest when somebody wants to read on', async () => {
    mountDescription();
    const more = await screen.findByRole('button', { name: 'Read on' });

    await userEvent.click(more);

    await expect.poll(() => more.getAttribute('aria-expanded')).toBe('true');
    expect(more.textContent).toContain('Show less');
  });

  function mountDescription(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideDetailsFakes({ listings: [listing] }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(DescriptionWidget);
  }
});
