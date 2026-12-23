import { Answers, FormValues } from '@marketplace/core/forms/util';
import { CampaignDraft } from '@marketplace/entities/campaign/model';

/** What the page knows without asking. */
export interface CampaignStart {
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function campaignDraftFrom(
  values: FormValues,
  from: CampaignStart,
): CampaignDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    goal: answers.choice('goal', 'views'),
    placement: answers.choice('placement', 'search-results'),
    audience: answers.text('audience'),
    budget: answers.has('budget')
      ? answers.money('budget', from.currency)
      : undefined,
    startsAt: answers.day('startsAt'),
    endsAt: answers.has('endsAt') ? answers.text('endsAt') : undefined,
    advertiserId: from.personId,
    listingIds: [],
  };
}
