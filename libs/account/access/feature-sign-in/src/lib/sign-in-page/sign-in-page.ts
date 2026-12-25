import { Component, computed, inject, input } from '@angular/core';
import {
  Entrance,
  OwnShop,
  WayBack,
} from '@marketplace/account/access/data-access';
import { AccessCard, CodeStep } from '@marketplace/account/access/ui';
import {
  Credentials,
  accessRules,
} from '@marketplace/core/authentication/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FieldSchema,
  FormSchema,
  FormValues,
} from '@marketplace/core/forms/util';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { Link } from '@marketplace/design-system/link';
import { SignInPagePeople } from '../sign-in-page-people/sign-in-page-people';

const SCHEMA: FormSchema = {
  fields: [
    {
      name: 'email',
      label: 'E-mail address',
      type: 'email',
      required: true,
      autocomplete: 'username',
    },
    {
      name: 'password',
      label: 'Password',
      type: 'password',
      required: true,
      autocomplete: 'current-password',
    },
  ],
};

const REMEMBER: FieldSchema = {
  name: 'remember',
  label: 'Remember me',
  type: 'yes-no',
};

/** Getting in with a password, and with a code from an app for who wants that. */
@Component({
  selector: 'account-sign-in-page',
  imports: [
    AccessCard,
    Button,
    CodeStep,
    Link,
    MarketLink,
    PageLayout,
    SchemaForm,
    SignInPagePeople,
    Slot,
    TextPipe,
  ],
  providers: [Entrance],
  templateUrl: './sign-in-page.html',
})
export class SignInPage {
  private readonly wayBack = inject(WayBack);
  private readonly shop = inject(OwnShop);
  protected readonly entrance = inject(Entrance);

  /** Where somebody was, from the address. */
  readonly returnTo = input<string>();
  /** For the other ways in, so they lead back to the same place. */
  protected readonly params = computed(() => {
    const returnTo = this.returnTo();
    return returnTo ? { returnTo } : {};
  });

  private readonly remembers =
    accessRules(inject(MarketStore).configuration()).rememberDays > 0;
  protected readonly schema: FormSchema = this.remembers
    ? { fields: [...SCHEMA.fields, REMEMBER] }
    : SCHEMA;

  constructor() {
    describePage(() => ({ title: 'Sign in', isPrivate: true }));
  }

  protected send({ email, password, remember }: FormValues): Promise<void> {
    return this.signIn({
      email,
      password,
      ...(this.remembers && { remember: remember === true }),
    } as Credentials);
  }

  protected async signIn(credentials: Credentials): Promise<void> {
    if (await this.entrance.signIn(credentials)) await this.goOn();
  }

  protected async enter(code: string): Promise<void> {
    if (await this.entrance.enter(code)) await this.goOn();
  }

  private async goOn(): Promise<void> {
    await this.shop.enter().catch(() => undefined);
    await this.wayBack.follow(this.returnTo());
  }
}
