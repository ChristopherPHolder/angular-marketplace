import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideValuationFakes } from '@marketplace/services/valuation/testing';
import { ValueMyItemPage } from './value-my-item-page';

describe(ValueMyItemPage, () => {
  it('asks for the middle of what others cost, without its own price', async () => {
    await openPage('?listing=demo:1');

    // Five others from 800 to 1,200, in good shape.
    const basis = await screen.findByText(
      /From the prices of 5 similar things/,
    );
    expect(basis.previousElementSibling?.textContent).toBe('€1,000');
  });

  it('asks for less when it needs work and has to go soon', async () => {
    await openPage('?listing=demo:1');

    await userEvent.click(
      await screen.findByRole('radio', { name: /Needs work/ }),
    );
    await userEvent.click(
      screen.getByRole('switch', {
        name: 'I want to sell it within two weeks',
      }),
    );

    // 900 − 30 % − 8 % is 579.60, on a sign 580.
    expect(
      await screen.findByText('€580', { selector: 'strong' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('starts with those that cost about as much', async () => {
    await openPage('?listing=demo:1&condition=like-new');

    const similar = await screen.findByRole('region', {
      name: 'They cost about as much',
    });

    // In the best shape it is worth 1,100.
    expect(within(similar).getAllByRole('link')[0].textContent).toContain(
      'Boat 4',
    );
  });

  it('says that there are too few, and still knows an expert', async () => {
    const router = await openPage('?words=spaceship');
    await screen.findByText('Too few to compare');

    await userEvent.click(
      screen.getByRole('button', { name: 'Ask an expert' }),
    );

    await expect
      .poll(() => router.url)
      .toBe('/wheels/services/overview/service-offer/demo:new');
  });

  async function openPage(query: string): Promise<Router> {
    TestBed.configureTestingModule({
      providers: [
        provideValuationFakes(),
        provideRouter([
          { path: 'valuation', component: ValueMyItemPage },
          { path: '**', children: [] },
        ]),
      ],
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(`/valuation${query}`);
    return TestBed.inject(Router);
  }
});
