import { TestBed } from '@angular/core/testing';
import { TransportStore } from '@marketplace/services/transport/data-access';
import { provideTransportFakes } from './provide-transport-fakes';

describe(provideTransportFakes, () => {
  it('knows two places', async () => {
    TestBed.configureTestingModule({ providers: [provideTransportFakes()] });

    const places = TestBed.runInInjectionContext(() =>
      TestBed.inject(TransportStore).places(() => 'mill'),
    );

    await expect
      .poll(() => places.value()?.map(({ label }) => label))
      .toEqual(['Mill Lane 4']);
  });
});
