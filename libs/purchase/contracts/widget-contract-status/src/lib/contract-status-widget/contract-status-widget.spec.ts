import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { orderTitle } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import {
  ContractsSeed,
  provideContractsFakes,
} from '@marketplace/purchase/contracts/testing';
import { ContractStatusOptions } from '../contract-status-options';
import { ContractStatusSettings } from '../contract-status-settings/contract-status-settings';
import { ContractStatusWidget } from '../contract-status-widget/contract-status-widget';

const order = orderMother.build({ id: 'demo:1', status: 'placed' });

describe(ContractStatusWidget, () => {
  it('says how far it is', async () => {
    mountContractStatus();

    const way = within(await screen.findByRole('list', { name: 'Progress' }));
    const now = way.getByRole('listitem', { current: 'step' });
    expect(now.textContent).toContain('Ordered');
  });

  it('says what happens next', async () => {
    mountContractStatus();

    expect(
      await screen.findByText(
        'The seller has signed. Read it, and put your name below.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountContractStatus({ seed: { orders: [] } });

    const words = await screen.findByText('You have no contracts yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountContractStatus({
      seed: { orders: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('You have no contracts yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountContractStatus({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountContractStatus();

    expect(
      (await screen.findAllByText(orderTitle(order))).length,
    ).toBeGreaterThan(0);
  });

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountContractStatus({
    seed = { orders: [order] },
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
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(OrderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ContractStatusWidget);
    return repository;
  }

  function mountSettings(options: Partial<ContractStatusOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<ContractStatusOptions>) => void>();
    TestBed.createComponent(ContractStatusSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
