import { Answers, FormValues } from '@marketplace/core/forms/util';
import { MarketingCampaignDraft } from '@marketplace/entities/marketing-campaign/model';

/** What the page knows without asking. */
export interface MarketingCampaignStart {
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function marketingCampaignDraftFrom(
  values: FormValues,
  from: MarketingCampaignStart,
): MarketingCampaignDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    channel: answers.choice('channel', 'email'),
    subject: answers.text('subject'),
    message: answers.text('message'),
    audience: answers.text('audience'),
    budget: answers.money('budget', from.currency),
    startsAt: answers.day('startsAt'),
    endsAt: answers.has('endsAt') ? answers.text('endsAt') : undefined,
  };
}
