import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { WhatWeDoWidget } from './what-we-do-widget';

describe(WhatWeDoWidget, () => {
  it('answers for what somebody wants to do', async () => {
    mountWhatWeDo();

    await userEvent.click(
      await screen.findByRole('tab', { name: 'Sell something' }),
    );

    await expect
      .poll(() => readAnswer().getByRole('heading').textContent)
      .toBe('A few pictures, a price, and it is online');
    expect(readAnswer().getAllByRole('listitem')).toHaveLength(3);
  });

  it('can be used with the arrow keys', async () => {
    mountWhatWeDo();
    (await screen.findByRole('tab', { name: 'Find something' })).focus();

    await userEvent.keyboard('{ArrowDown}');

    await expect
      .poll(() => readAnswer().getByRole('heading').textContent)
      .toBe('A few pictures, a price, and it is online');
  });

  it('only leads to what is there', async () => {
    mountWhatWeDo();
    await screen.findByRole('link', { name: 'Look around' });

    await userEvent.click(screen.getByRole('tab', { name: 'Work with us' }));

    await expect.poll(() => screen.queryByRole('link')).toBeNull();
  });

  const readAnswer = () => within(screen.getByRole('tabpanel'));

  function mountWhatWeDo() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ name: 'Tidewater', modules: ['search/results'] }),
        provideWidget({}),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(WhatWeDoWidget);
  }
});
