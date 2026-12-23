import { TestBed } from '@angular/core/testing';
import { ApiClient } from '@marketplace/core/api/util';
import {
  FRAUD_PATH,
  fraudMother,
  provideFraudFakes,
} from './provide-fraud-fakes';

describe(provideFraudFakes, () => {
  it('keeps what was decided, like the server does', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideFraudFakes({ files: [fraudMother.file({ id: 'demo:1' })] }),
      ],
    });
    const api = TestBed.inject(ApiClient);

    await api.post(`${FRAUD_PATH}/cases/demo%3A1/decisions`, {
      verdict: 'watch',
      reason: 'New, but polite',
    });

    await expect(api.get(`${FRAUD_PATH}/cases`)).resolves.toMatchObject([
      { status: 'watched' },
    ]);
  });
});
