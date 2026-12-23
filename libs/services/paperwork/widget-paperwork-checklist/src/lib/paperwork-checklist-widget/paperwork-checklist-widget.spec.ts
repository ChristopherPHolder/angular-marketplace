import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideWidget } from '@marketplace/core/widgets/util';
import { providePaperworkFakes } from '@marketplace/services/paperwork/testing';
import { PaperworkChecklistWidget } from './paperwork-checklist-widget';

describe(PaperworkChecklistWidget, () => {
  it('says when somebody has everything together', async () => {
    mountWidget({ options: { job: 'take-off' } });

    await userEvent.click(await screen.findByText('Your identity card'));
    expect(screen.getByText(/We go there for €39/)).toBeInstanceOf(HTMLElement);
    await userEvent.click(screen.getByText('The papers it has'));

    expect(await screen.findByText(/You have everything/)).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('takes along what the page is about', async () => {
    mountWidget({ context: { listingId: 'demo:7' } });

    const link = await screen.findByRole('link', { name: 'Let us do it' });

    expect(link.getAttribute('href')).toBe(
      '/wheels/services/paperwork?job=change-owner&listing=demo:7',
    );
  });

  function mountWidget(use: Parameters<typeof provideWidget>[0]) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(use),
        providePaperworkFakes(),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(PaperworkChecklistWidget);
  }
});
