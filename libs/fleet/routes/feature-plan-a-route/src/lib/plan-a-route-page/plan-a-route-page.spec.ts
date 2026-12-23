import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { RouteRepositoryFake } from '@marketplace/entities/route/testing';
import { provideRoutesFakes } from '@marketplace/fleet/routes/testing';
import { PlanARoutePage } from '../plan-a-route-page/plan-a-route-page';

describe(PlanARoutePage, () => {
  it('sends what was filled in', async () => {
    openPage();
    await fillInForm({ Name: 'Harbour', Leaves: '2026-04-02', Distance: 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Plan the round' }),
    );

    expect(
      await screen.findByText('Planned. The driver sees it on their phone.'),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(RouteRepositoryFake).getRoutes()).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Plan the round' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(TestBed.inject(RouteRepositoryFake).getRoutes()).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    openPage();
    TestBed.inject(RouteRepositoryFake).refuse(503);
    await fillInForm({ Name: 'Harbour', Leaves: '2026-04-02', Distance: 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Plan the round' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [provideRoutesFakes({ routes: [] }), provideRouter([])],
    });
    TestBed.createComponent(PlanARoutePage);
  }
});
