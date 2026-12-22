import { TestBed } from '@angular/core/testing';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { KindAnswers } from './kind-answers';

describe(KindAnswers, () => {
  it('counts who said something', async () => {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes(), provideListingRepositoryFake()],
    });
    const about = (id: string, type: string, attributes: object) =>
      listingMother.build({ id, type, attributes: { ...attributes } });
    TestBed.inject(ListingRepositoryFake).setListings([
      about('demo:1', 'shoe', { size: '41', box: false }),
      about('demo:2', 'shoe', { size: '' }),
      about('demo:3', 'shirt', { size: 'M' }),
    ]);

    const answers = TestBed.runInInjectionContext(() =>
      TestBed.inject(KindAnswers).of(() => 'shoe'),
    );

    await expect.poll(() => answers()?.listings).toBe(2);
    expect(answers()?.answered('size')).toBe(1);
    expect(answers()?.answered('box')).toBe(1);
    expect(answers()?.example?.type).toBe('shoe');
  });
});
