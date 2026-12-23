import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CaseRepositoryFake,
  caseMother,
} from '@marketplace/entities/case/testing';
import { HomeSeed, provideHomeFakes } from '@marketplace/helpdesk/home/testing';
import { BreachingSoonWidget } from '../breaching-soon-widget/breaching-soon-widget';

describe(BreachingSoonWidget, () => {
  it('counts down to the next one', async () => {
    mountBreachingSoon();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountBreachingSoon({ seed: { cases: [] }, options: { whenEmpty: 'say' } });

    expect(
      await screen.findByText('No case is running out of time'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountBreachingSoon({ seed: { cases: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No case is running out of time');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBreachingSoon({ seed: { cases: [] } });

    const words = await screen.findByText('No case is running out of time');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBreachingSoon({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountBreachingSoon({
    seed = {
      cases: [
        caseMother.build({
          id: 'demo:1',
          status: 'open',
          answerBy: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HomeSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHomeFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CaseRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BreachingSoonWidget);
    return repository;
  }
});
