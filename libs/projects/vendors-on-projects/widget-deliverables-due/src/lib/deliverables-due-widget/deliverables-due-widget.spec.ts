import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ContractRepositoryFake,
  contractMother,
} from '@marketplace/entities/contract/testing';
import {
  VendorsOnProjectsSeed,
  provideVendorsOnProjectsFakes,
} from '@marketplace/projects/vendors-on-projects/testing';
import { DeliverablesDueWidget } from '../deliverables-due-widget/deliverables-due-widget';

describe(DeliverablesDueWidget, () => {
  it('counts down to the next one', async () => {
    mountDeliverablesDue();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountDeliverablesDue({
      seed: { contracts: [] },
      options: { whenEmpty: 'say' },
    });

    expect(
      await screen.findByText('Nothing is due from suppliers'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountDeliverablesDue({
      seed: { contracts: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is due from suppliers');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDeliverablesDue({ seed: { contracts: [] } });

    const words = await screen.findByText('Nothing is due from suppliers');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDeliverablesDue({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountDeliverablesDue({
    seed = {
      contracts: [
        contractMother.build({
          id: 'demo:1',
          status: 'signed',
          endsAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: VendorsOnProjectsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideVendorsOnProjectsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ContractRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DeliverablesDueWidget);
    return repository;
  }
});
