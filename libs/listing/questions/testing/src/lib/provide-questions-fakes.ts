import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { Question } from '@marketplace/entities/question/model';
import {
  QuestionRepositoryFake,
  provideQuestionRepositoryFake,
  questionMother,
} from '@marketplace/entities/question/testing';

export interface QuestionsSeed {
  readonly questions?: readonly Question[];
  /** Nobody is signed in then. */
  readonly isVisitor?: boolean;
  /** The shop Ada answers for. She only buys, unless a test says so. */
  readonly sellerId?: string;
}

/**
 * A market with a backend that lives in memory, visited by Ada, `demo:1`. The shop
 * `demo:shop` sells the one listing, `demo:1`.
 */
export function provideQuestionsFakes({
  questions = questionMother.list(5),
  isVisitor = false,
  sellerId,
}: QuestionsSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    isVisitor
      ? []
      : provideSignedInUser({
          id: 'demo:1',
          name: 'Ada Buyer',
          permissions: [],
        }),
    provideWidgetRegistryFake(),
    provideNoLayouts(),
    provideActionsFake(),
    provideApiClientFake(),
    provideQuestionRepositoryFake(),
    provideListingRepositoryFake(),
    provideEnvironmentInitializer(() => {
      const kept = inject(QuestionRepositoryFake);
      kept.set(questions);
      inject(ListingRepositoryFake).set([
        listingMother.build({
          id: 'demo:1',
          title: 'Comet 3',
          sellerId: 'demo:shop',
        }),
      ]);
      const area = 'markets/wheels/areas/listing';
      inject(ApiClientFake)
        .onGet(`${area}/helped`, { ids: [] })
        .onGet(`${area}/questions/waiting`, () => ({
          sellerId,
          waiting: sellerId
            ? kept.all().filter(({ status }) => status === 'open')
            : [],
        }));
    }),
  ]);
}
