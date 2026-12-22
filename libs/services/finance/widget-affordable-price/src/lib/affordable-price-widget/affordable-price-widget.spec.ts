import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { fireEvent, screen } from '@testing-library/dom';
import { provideWidget } from '@marketplace/core/widgets/util';
import { provideFinanceFakes } from '@marketplace/services/finance/testing';
import { AffordablePriceOptions } from '../affordable-price-options';
import { AffordablePriceWidget } from './affordable-price-widget';

describe(AffordablePriceWidget, () => {
  it('leads to what costs no more than that', async () => {
    mountWidget({});

    const link = await screen.findByRole('link', {
      name: 'Show me what there is',
    });

    expect(screen.getByText('€25,494')).toBeInstanceOf(HTMLElement);
    expect(link.getAttribute('href')).toBe(
      '/wheels/search/results?f.price=..25494',
    );
  });

  it('says so when nothing is left to pay with', async () => {
    mountWidget({});

    fireEvent.input(
      await screen.findByRole('slider', { name: 'What you need a month' }),
      { target: { value: '2800' } },
    );

    expect(
      await screen.findByText('With this, nobody lends you money'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('asks about more years and more savings for a home', async () => {
    mountWidget({ months: 240 });

    const slider = (name: string) =>
      screen.findByRole<HTMLInputElement>('slider', { name });

    expect((await slider('You pay it back over')).max).toBe('420');
    expect((await slider('What you have already')).max).toBe('300000');
  });

  function mountWidget(options: Partial<AffordablePriceOptions>) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ options }),
        provideFinanceFakes(),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(AffordablePriceWidget);
  }
});
