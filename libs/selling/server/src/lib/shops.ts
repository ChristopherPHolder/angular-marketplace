import { AuthenticationSource } from '@marketplace/core/authentication/contract';
import { ChangeListener } from '@marketplace/server/plugins';

/** Whoever asked for a shop runs it as soon as the market let it in, and hears about it. */
export const openShop: ChangeListener = async (
  { kind, item, before },
  { data, people },
) => {
  if (kind !== 'seller' || !before || before['status'] === item['status']) {
    return;
  }
  const { name, userId, status } = item;
  if (typeof userId !== 'string') return;
  if (status === 'active' && before['status'] === 'pending') {
    const { companies } =
      data.service<AuthenticationSource>('authentication') ?? {};
    await companies?.open?.({
      id: item.id,
      name: String(name),
      ownerId: userId,
    });
    await people.tell(userId, {
      topic: 'shop.opened',
      text: 'Your shop {shop} is open. Go to “Start selling” to work for it.',
      values: { shop: String(name) },
      tone: 'success',
    });
  }
  if (status === 'blocked') {
    await people.tell(userId, {
      topic: 'shop.blocked',
      text: 'We closed your shop {shop}. Write to us if you think that is wrong.',
      values: { shop: String(name) },
      tone: 'danger',
    });
  }
};

/** What the market looked at before it said “checked by us”. */
const CHECKED = ['kind', 'legalName', 'registrationNumber'];

/** A business that gives another name was not checked under that one. */
export const checkBusinessAgain: ChangeListener = async (
  { kind, item, before, by },
  { data },
) => {
  if (kind !== 'seller' || !before || item['verified'] !== true) return;
  const isOwn = by.sellerId === item.id || by.user?.id === item['userId'];
  if (isOwn && CHECKED.some((field) => before[field] !== item[field])) {
    await data.change('seller', item.id, { verified: false }, by);
  }
};
