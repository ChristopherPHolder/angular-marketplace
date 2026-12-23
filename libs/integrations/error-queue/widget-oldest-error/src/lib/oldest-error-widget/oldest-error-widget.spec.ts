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
import {
  ErrorQueueSeed,
  provideErrorQueueFakes,
} from '@marketplace/integrations/error-queue/testing';
import { OldestErrorWidget } from '../oldest-error-widget/oldest-error-widget';

describe(OldestErrorWidget, () => {
  it('counts down to the next one', async () => {
    mountOldestError();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountOldestError({ seed: { cases: [] }, options: { whenEmpty: 'say' } });

    expect(await screen.findByText('No error waits')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountOldestError({ seed: { cases: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No error waits');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOldestError({ seed: { cases: [] } });

    const words = await screen.findByText('No error waits');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOldestError({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountOldestError({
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
    readonly seed?: ErrorQueueSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideErrorQueueFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CaseRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OldestErrorWidget);
    return repository;
  }
});
