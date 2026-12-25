import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { screen } from '@testing-library/dom';
import { RecordCountdownWidget } from './record-countdown-widget';

const inHours = (hours: number) =>
  new Date(Date.now() + hours * 3_600_000).toISOString();

describe(RecordCountdownWidget, () => {
  it('waits for the next one, and not for one that is over', async () => {
    mount([
      listingMother.build({
        id: 'demo:1',
        title: 'Over',
        publishedAt: inHours(-1),
      }),
      listingMother.build({
        id: 'demo:2',
        title: 'Soon',
        publishedAt: inHours(5),
      }),
      listingMother.build({
        id: 'demo:3',
        title: 'Late',
        publishedAt: inHours(50),
      }),
    ]);

    expect(await screen.findByText('Soon')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('Over')).toBeNull();
    expect(
      screen.getByRole('link', { name: 'Be there' }).getAttribute('href'),
    ).toMatch(/\/live\/show\/demo:2$/);
  });

  it('says so when nothing is coming', async () => {
    mount([listingMother.build({ publishedAt: inHours(-1) })]);

    expect(await screen.findByText('Nothing planned')).toBeInstanceOf(
      HTMLElement,
    );
  });
});

function mount(all: Parameters<ListingRepositoryFake['set']>[0]): void {
  TestBed.configureTestingModule({
    providers: [
      provideMarket(),
      provideRouter([]),
      provideWidget({
        options: {
          kind: 'listing',
          when: 'publishedAt',
          link: 'live/show',
          linkLabel: 'Be there',
          empty: 'Nothing planned',
          whenEmpty: 'say',
        },
      }),
      provideListingRepositoryFake(),
    ],
  });
  TestBed.inject(ListingRepositoryFake).set(all);
  TestBed.createComponent(RecordCountdownWidget);
}
