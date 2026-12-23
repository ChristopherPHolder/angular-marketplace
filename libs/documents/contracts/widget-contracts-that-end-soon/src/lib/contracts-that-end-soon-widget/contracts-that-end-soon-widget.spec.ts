import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ContractsSeed,
  provideContractsFakes,
} from '@marketplace/documents/contracts/testing';
import {
  DocumentRepositoryFake,
  documentMother,
} from '@marketplace/entities/document/testing';
import { ContractsThatEndSoonWidget } from '../contracts-that-end-soon-widget/contracts-that-end-soon-widget';

describe(ContractsThatEndSoonWidget, () => {
  it('counts down to the next one', async () => {
    mountContractsThatEndSoon();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountContractsThatEndSoon({
      seed: { documents: [] },
      options: { whenEmpty: 'say' },
    });

    expect(await screen.findByText('No contract ends soon')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountContractsThatEndSoon({
      seed: { documents: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No contract ends soon');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountContractsThatEndSoon({ seed: { documents: [] } });

    const words = await screen.findByText('No contract ends soon');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountContractsThatEndSoon({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountContractsThatEndSoon({
    seed = {
      documents: [
        documentMother.build({
          id: 'demo:1',
          status: 'final',
          endsAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ContractsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideContractsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(DocumentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ContractsThatEndSoonWidget);
    return repository;
  }
});
