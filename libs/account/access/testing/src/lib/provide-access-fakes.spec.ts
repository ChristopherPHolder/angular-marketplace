import { TestBed } from '@angular/core/testing';
import { WayBack } from '@marketplace/account/access/data-access';
import { Router } from '@angular/router';
import { provideAccessFakes } from './provide-access-fakes';

describe(provideAccessFakes, () => {
  it('lets a test see where somebody ends up', async () => {
    TestBed.configureTestingModule({ providers: [provideAccessFakes()] });

    await TestBed.inject(WayBack).follow('/wheels/purchase/bag');

    expect(TestBed.inject(Router).url).toBe('/wheels/purchase/bag');
  });
});
