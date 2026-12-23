import { TestBed } from '@angular/core/testing';
import {
  fraudMother,
  provideFraudFakes,
} from '@marketplace/operations/fraud/testing';
import { FraudStore } from './fraud-store';

describe(FraudStore, () => {
  it('loads the list again after a decision', async () => {
    const store = setUp();
    const cases = TestBed.runInInjectionContext(() => store.cases());
    const statuses = () => cases.value()?.map(({ status }) => status);
    await expect.poll(statuses).toEqual(['open']);

    await store.decide('demo:1', { verdict: 'fine', reason: 'A family' });

    await expect.poll(statuses).toEqual(['fine']);
  });

  it('takes a case, and gives it back', async () => {
    const store = setUp();

    await expect(store.take('demo:1')).resolves.toMatchObject({
      handledByName: 'Noor Vale',
    });
    await expect(store.giveBack('demo:1')).resolves.toMatchObject({
      handledByName: undefined,
    });
  });

  function setUp(): FraudStore {
    TestBed.configureTestingModule({
      providers: [
        provideFraudFakes({ files: [fraudMother.file({ id: 'demo:1' })] }),
      ],
    });
    return TestBed.inject(FraudStore);
  }
});
