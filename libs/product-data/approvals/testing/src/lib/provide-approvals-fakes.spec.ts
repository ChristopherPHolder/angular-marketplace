import { TestBed } from '@angular/core/testing';
import { ItemRepository } from '@marketplace/entities/item/data-access';
import {
  ItemRepositoryFake,
  itemMother,
} from '@marketplace/entities/item/testing';
import { ApprovalsStore } from '@marketplace/product-data/approvals/data-access';
import { provideApprovalsFakes } from './provide-approvals-fakes';

describe(provideApprovalsFakes, () => {
  it('starts with a few items', async () => {
    TestBed.configureTestingModule({ providers: [provideApprovalsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ApprovalsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideApprovalsFakes({ items: [itemMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(ItemRepositoryFake).getItems()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideApprovalsFakes()] });
    TestBed.inject(ItemRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ItemRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
