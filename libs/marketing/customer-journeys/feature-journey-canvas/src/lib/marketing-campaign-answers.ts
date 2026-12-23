import { Answers, FormValues } from '@marketplace/core/forms/util';
import {
  MarketingCampaign,
  MarketingCampaignDraft,
} from '@marketplace/entities/marketing-campaign/model';

/** What a form about marketing campaign starts with. */
export function marketingCampaignAnswers(
  marketingCampaign: MarketingCampaign,
): FormValues {
  return {
    name: marketingCampaign.name,
    channel: marketingCampaign.channel,
    subject: marketingCampaign.subject,
    message: marketingCampaign.message,
    audience: marketingCampaign.audience,
    budget: marketingCampaign.budget.amount,
    startsAt: marketingCampaign.startsAt.slice(0, 10),
    endsAt: marketingCampaign.endsAt?.slice(0, 10),
  };
}

/** The other way around. What nobody is asked stays as it is. */
export function marketingCampaignChangesFrom(
  values: FormValues,
  currency: string,
): Partial<MarketingCampaignDraft> {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    channel: answers.choice('channel', 'email'),
    subject: answers.text('subject'),
    message: answers.text('message'),
    audience: answers.text('audience'),
    budget: answers.money('budget', currency),
    startsAt: answers.day('startsAt'),
    endsAt: answers.has('endsAt') ? answers.text('endsAt') : undefined,
  };
}
