import { Component, computed, inject, input } from '@angular/core';
import {
  Entrance,
  OwnShop,
  WayBack,
} from '@marketplace/account/access/data-access';
import {
  AccessCard,
  CodeStep,
  MAILBOX,
  NEW_PASSWORD,
} from '@marketplace/account/access/ui';
import { NewAccount, accessRules } from '@marketplace/core/authentication/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { NewShop } from '@marketplace/core/session/util';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FieldSchema,
  FormSchema,
  FormValues,
} from '@marketplace/core/forms/util';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { NotificationPreferences } from '@marketplace/core/notifications/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Link } from '@marketplace/design-system/link';

const NAME: FieldSchema = {
  name: 'name',
  label: 'Full name',
  type: 'text',
  required: true,
  autocomplete: 'name',
};
const PASSWORD: FieldSchema = { ...NEW_PASSWORD, label: 'Password' };
const AGREES: FieldSchema = {
  name: 'agrees',
  label: 'I agree to the terms',
  type: 'yes-no',
  required: true,
};

const NEWS: FieldSchema = {
  name: 'news',
  label: 'I would like news and offers by e-mail',
  type: 'yes-no',
};

const FIELDS: readonly FieldSchema[] = [NAME, MAILBOX, PASSWORD];

/** Where the account comes with a shop, and buyers have to reach it. */
const SHOP_FIELDS: readonly FieldSchema[] = [
  { ...NAME, label: 'User name' },
  MAILBOX,
  {
    name: 'contactPhone',
    label: 'Phone',
    type: 'phone',
    required: true,
    autocomplete: 'tel',
  },
  {
    name: 'contactByChat',
    label: 'People can reach me on WhatsApp',
    type: 'yes-no',
  },
  PASSWORD,
  {
    name: 'kind',
    label: 'Kind of account',
    type: 'choice',
    required: true,
    options: [
      { value: 'private', label: 'Private' },
      { value: 'professional', label: 'Professional' },
    ],
  },
];

/**
 * One account for buying and selling. It opens with the code from the e-mail,
 * so nobody can take an address that isn't theirs, and nobody learns whether
 * somebody has one here already.
 */
@Component({
  selector: 'account-register-page',
  imports: [
    AccessCard,
    CodeStep,
    Link,
    MarketLink,
    PageLayout,
    SchemaForm,
    Slot,
    TextPipe,
  ],
  providers: [Entrance],
  templateUrl: './register-page.html',
})
export class RegisterPage {
  private readonly wayBack = inject(WayBack);
  private readonly shop = inject(OwnShop);
  private readonly market = inject(MarketStore);
  private readonly preferences = inject(NotificationPreferences);
  protected readonly entrance = inject(Entrance);

  /** Where somebody was, from the address. */
  readonly returnTo = input<string>();
  protected readonly params = computed(() => {
    const returnTo = this.returnTo();
    return returnTo ? { returnTo } : {};
  });
  private readonly rules = computed(() =>
    accessRules(this.market.configuration()),
  );
  protected readonly schema = computed((): FormSchema => {
    const { termsAt, asksForNews } = this.rules();
    return {
      fields: [
        ...(this.shop.comesWithAccount() ? SHOP_FIELDS : FIELDS),
        {
          ...AGREES,
          ...(termsAt && {
            readMore: { path: termsAt, label: 'I agree to the [terms]' },
          }),
        },
        ...(asksForNews ? [NEWS] : []),
      ],
    };
  });
  /** Waits until the address is proven. */
  private newShop?: NewShop;
  private wantsNews = false;

  constructor() {
    describePage(() => ({
      title: 'Create an account',
      description: 'One account for buying and selling.',
    }));
  }

  protected async send(answers: FormValues): Promise<void> {
    const { name, email, password } = answers as unknown as NewAccount;
    this.wantsNews = answers['news'] === true;
    if (this.shop.comesWithAccount()) {
      const { kind, contactPhone, contactByChat } =
        answers as unknown as NewShop;
      this.newShop = { name, kind, contactPhone, contactByChat };
    }
    await this.entrance.register({ name, email, password });
  }

  protected async enter(code: string): Promise<void> {
    if (!(await this.entrance.enter(code))) return;
    // Without a shop they are still in, and can open one later.
    if (this.newShop) await this.shop.open(this.newShop).catch(() => undefined);
    if (this.wantsNews) await this.subscribe();
    await this.wayBack.follow(this.returnTo());
  }

  /** Where people can also take it back. Without it nobody gets any. */
  private async subscribe(): Promise<void> {
    const { channels } = this.preferences.current();
    await this.preferences
      .change({
        channels: {
          ...channels,
          news: [...new Set([...channels.news, 'email' as const])],
        },
      })
      .catch(() => undefined);
  }
}
