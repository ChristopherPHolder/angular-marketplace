import type { PartnerAd } from './ads';
import type { PartnerShop } from './shops';
import type { Department } from './departments';
import type { PartnerBid, PartnerBidInput } from './bids';
import type { PartnerChat, PartnerChatInput } from './chats';

/** What can be asked for, by its name in their addresses. */
export interface PartnerMarketplaceRecords {
  readonly ads: PartnerAd;
  readonly shops: PartnerShop;
  readonly departments: Department;
  readonly bids: PartnerBid;
  readonly chats: PartnerChat;
}
export type PartnerMarketplaceResource = keyof PartnerMarketplaceRecords;

/** What can be made and changed. */
export interface PartnerMarketplaceInputs {
  readonly bids: PartnerBidInput;
  readonly chats: PartnerChatInput;
}
