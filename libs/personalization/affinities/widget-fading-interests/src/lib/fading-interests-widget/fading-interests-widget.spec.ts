import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { FadingInterestsWidget } from '../fading-interests-widget/fading-interests-widget';

describe(FadingInterestsWidget, () => {
  it('says which was the highest', async () => {
    mountFadingInterests();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('August');
  });

  it('has every number in its table', async () => {
    mountFadingInterests();
    const table = within(
      await screen.findByRole('table', { name: 'Visits in thousands' }),
    );

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(6);
  });

  function mountFadingInterests(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(FadingInterestsWidget);
  }
});
