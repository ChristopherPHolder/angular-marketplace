import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { routeTitle } from '@marketplace/entities/route/model';
import {
  RouteRepositoryFake,
  routeMother,
} from '@marketplace/entities/route/testing';
import {
  DispatchSeed,
  provideDispatchFakes,
} from '@marketplace/field-service/dispatch/testing';
import { DispatchLoadPage } from '../dispatch-load-page/dispatch-load-page';

describe(DispatchLoadPage, () => {
  it('shows the newest', async () => {
    openPage({ routes: [routeMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          routeTitle(routeMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ routes: routeMother.list(3, { status: 'planned' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Planned')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ routes: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(routeTitle(routeMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Dispatch board/ })
      ).getAttribute('href'),
    ).toBe('/wheels/field-service/dispatch');
  });

  function openPage(seed: DispatchSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideDispatchFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(RouteRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(DispatchLoadPage);
    return fake;
  }
});
