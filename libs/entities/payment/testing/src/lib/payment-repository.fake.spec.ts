import { TestBed } from '@angular/core/testing';
import { PaymentRepository } from '@marketplace/entities/payment/data-access';
import { readPayment } from '@marketplace/entities/payment/model';
import {
  PaymentRepositoryFake,
  providePaymentRepositoryFake,
} from './payment-repository.fake';
import { paymentMother } from './payment.mother';

describe(PaymentRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createPaymentRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createPaymentRepositoryFake();

    const created = await repository.create(paymentMother.build());

    expect(fake.getPayments()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createPaymentRepositoryFake();
    fake.setPayments([paymentMother.build({ status: 'pending' })]);

    await expect(
      repository.change('demo:1', { status: 'partly-refunded' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'authorized' }),
    ).toMatchObject({ status: 'authorized' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createPaymentRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createPaymentRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('paymentMother', () => {
  it('makes complete ones that all differ', () => {
    const all = paymentMother.list(12);

    expect(all.map(readPayment)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createPaymentRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [providePaymentRepositoryFake()],
  });
  const fake = TestBed.inject(PaymentRepositoryFake);
  fake.setPayments(paymentMother.list(5));
  return { fake, repository: TestBed.inject(PaymentRepository) };
}
