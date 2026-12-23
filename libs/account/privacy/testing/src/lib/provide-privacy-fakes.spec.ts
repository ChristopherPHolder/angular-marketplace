import { TestBed } from '@angular/core/testing';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { PRIVACY_PATH, providePrivacyFakes } from './provide-privacy-fakes';

describe(providePrivacyFakes, () => {
  it('has as many records as it counts', async () => {
    TestBed.configureTestingModule({ providers: [providePrivacyFakes()] });
    const api = TestBed.inject(ApiClientFake);

    const orders = await api.get(`${PRIVACY_PATH}/records/order`);

    expect(orders).toHaveLength(2);
  });
});
