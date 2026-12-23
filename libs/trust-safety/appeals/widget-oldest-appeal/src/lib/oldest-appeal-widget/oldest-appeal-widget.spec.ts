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
  AppealsSeed,
  provideAppealsFakes,
} from '@marketplace/trust-safety/appeals/testing';
import { OldestAppealWidget } from '../oldest-appeal-widget/oldest-appeal-widget';

describe(OldestAppealWidget, () => {
  it('counts down to the next one', async () => {
    mountOldestAppeal();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountOldestAppeal({ seed: { cases: [] }, options: { whenEmpty: 'say' } });

    expect(await screen.findByText('No appeal is waiting')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountOldestAppeal({ seed: { cases: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No appeal is waiting');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOldestAppeal({ seed: { cases: [] } });

    const words = await screen.findByText('No appeal is waiting');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOldestAppeal({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountOldestAppeal({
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
    readonly seed?: AppealsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAppealsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CaseRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OldestAppealWidget);
    return repository;
  }
});
