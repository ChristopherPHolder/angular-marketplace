import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { provideDetailsFakes } from '@marketplace/listing/details/testing';
import { DescriptionWidget } from '../description-widget/description-widget';

const SHORT = 'Bought in spring and looked after ever since.';

describe(DescriptionWidget, () => {
  it('shows the rest when somebody wants to read on', async () => {
    mountDescription(Array(8).fill(SHORT).join('\n\n'));
    const more = await screen.findByRole('button', { name: 'Read on' });

    await userEvent.click(more);

    await expect.poll(() => more.getAttribute('aria-expanded')).toBe('true');
    expect(more.textContent).toContain('Show less');
  });

  it('has nothing to open when all of it is there', async () => {
    mountDescription(SHORT);

    expect(await screen.findByText(SHORT)).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('button')).toBeNull();
  });

  function mountDescription(description: string) {
    const listing = listingMother.build({ id: 'demo:1', description });
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' } }),
        provideDetailsFakes({ listings: [listing] }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(DescriptionWidget);
  }
});
