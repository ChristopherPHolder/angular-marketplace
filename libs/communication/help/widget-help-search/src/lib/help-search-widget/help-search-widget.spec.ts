import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { HelpSearchWidget } from '../help-search-widget/help-search-widget';

describe(HelpSearchWidget, () => {
  it('answers what somebody typed in', async () => {
    mountHelpSearch();

    await userEvent.type(await screen.findByRole('textbox'), 'Refund{Enter}');

    expect((await screen.findByRole('status')).textContent).toContain(
      'We have something about Refund',
    );
  });

  it('answers an example somebody picks', async () => {
    mountHelpSearch();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Refund' }),
    );

    expect(
      ((await screen.findByRole('textbox')) as HTMLInputElement).value,
    ).toBe('Refund');
    expect((await screen.findByRole('status')).textContent).toContain(
      'We have something about Refund',
    );
  });

  it('also says when it knows nothing like it', async () => {
    mountHelpSearch();

    await userEvent.type(await screen.findByRole('textbox'), 'zzz{Enter}');

    expect((await screen.findByRole('status')).textContent).toContain(
      'Nothing about zzz yet. Write to us.',
    );
  });

  function mountHelpSearch(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(HelpSearchWidget);
  }
});
