import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  LocalRulesSeed,
  provideLocalRulesFakes,
} from '@marketplace/cross-border/local-rules/testing';
import {
  PolicyRepositoryFake,
  policyMother,
} from '@marketplace/entities/policy/testing';
import { DeadlinesAheadWidget } from '../deadlines-ahead-widget/deadlines-ahead-widget';

describe(DeadlinesAheadWidget, () => {
  it('counts down to the next one', async () => {
    mountDeadlinesAhead();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountDeadlinesAhead({
      seed: { policies: [] },
      options: { whenEmpty: 'say' },
    });

    expect(await screen.findByText('No deadline ahead')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountDeadlinesAhead({
      seed: { policies: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No deadline ahead');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDeadlinesAhead({ seed: { policies: [] } });

    const words = await screen.findByText('No deadline ahead');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDeadlinesAhead({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountDeadlinesAhead({
    seed = {
      policies: [
        policyMother.build({ id: 'demo:1', reviewAt: '2030-05-04T10:00:00Z' }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: LocalRulesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideLocalRulesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PolicyRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DeadlinesAheadWidget);
    return repository;
  }
});
