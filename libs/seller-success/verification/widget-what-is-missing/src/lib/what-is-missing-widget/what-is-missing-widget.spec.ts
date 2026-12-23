import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { WhatIsMissingWidget } from '../what-is-missing-widget/what-is-missing-widget';

describe(WhatIsMissingWidget, () => {
  it('counts what somebody ticks off', async () => {
    mountWhatIsMissing();
    await screen.findByText('0 of 3');

    await userEvent.click(screen.getByRole('checkbox', { name: 'Identity' }));

    expect(await screen.findByText('1 of 3')).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountWhatIsMissing();

    expect((await screen.findAllByText('Identity')).length).toBeGreaterThan(0);
  });

  function mountWhatIsMissing(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(WhatIsMissingWidget);
  }
});
