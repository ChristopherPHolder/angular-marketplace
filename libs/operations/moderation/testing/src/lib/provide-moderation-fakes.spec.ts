import { TestBed } from '@angular/core/testing';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { SellerRepositoryFake } from '@marketplace/entities/seller/testing';
import { ListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  HOUSE_RULES_DEFAULTS,
  readHouseRules,
} from '@marketplace/operations/moderation/util';
import {
  HOUSE_RULES_PATH,
  provideModerationFakes,
} from './provide-moderation-fakes';

describe(provideModerationFakes, () => {
  it('has listings that wait, their sellers and the usual rules', async () => {
    TestBed.configureTestingModule({ providers: [provideModerationFakes()] });

    const { items } = await TestBed.inject(ListingRepositoryFake).list();
    const sellers = TestBed.inject(SellerRepositoryFake).getSellers();
    const rules =
      await TestBed.inject(ApiClientFake).get<object>(HOUSE_RULES_PATH);

    expect(items.map(({ status }) => status)).toEqual(Array(3).fill('review'));
    expect(sellers.map(({ id }) => id)).toEqual(
      expect.arrayContaining(items.map(({ sellerId }) => sellerId)),
    );
    expect(readHouseRules({ ...rules })).toEqual(HOUSE_RULES_DEFAULTS);
  });
});
