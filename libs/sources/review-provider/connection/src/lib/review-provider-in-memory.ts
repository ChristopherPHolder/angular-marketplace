import {
  Asked,
  DEMO_KEY,
  Row,
  StandIn,
} from '@marketplace/sources/made-up/stand-in';
import { firstReviews, newProviderReview } from './reviews';
import { answererNamed, firstQuestions, newProductQuestion } from './questions';

const PAGE = 50;

/**
 * Stands in for the review provider as long as a client has none: answers the same requests
 * in the same way, from memory.
 */
export class ReviewProviderInMemory extends StandIn {
  protected readonly provider = 'review-provider';
  protected readonly start = '/api/';
  protected readonly kinds = {
    reviews: {
      prefix: 'rev',
      first: firstReviews,
      fresh: newProviderReview,
    },
    questions: {
      prefix: 'que',
      first: firstQuestions,
      fresh: newProductQuestion,
      named: answererNamed,
    },
  };

  protected isKnown({ request }: Asked) {
    return request.headers.get('Authorization') === `Token ${DEMO_KEY}`;
  }

  protected override page(rows: readonly Row[], url: URL): Response {
    const page = Number(url.searchParams.get('page') ?? 1);
    return Response.json({
      results: rows.slice((page - 1) * PAGE, page * PAGE),
      page,
      pages: Math.ceil(rows.length / PAGE),
    });
  }

  protected refuse(status: number, message: string): Response {
    return Response.json({ message }, { status });
  }
}
